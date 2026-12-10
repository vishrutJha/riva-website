import test from 'node:test';
import assert from 'node:assert/strict';
import {handleEnquiry, validateEnquiry, ENQUIRY_RECIPIENT} from '../server/enquiries.js';
const valid = {name:'Website Test', email:'test@example.com', phone:'+91 90000 00000', subject:'Skin consultation', message:'Testing an appointment enquiry.', consent:true, website:''};
function request(data=valid, {origin='https://skintreatments.rivaskinclinic.com', method='POST', headers={}}={}) {return new Request('https://skintreatments.rivaskinclinic.com/api/enquiries',{method,headers:{origin,'Content-Type':'application/json',...headers},...(method==='POST'?{body:JSON.stringify(data)}:{})});}

test('email adapter sends only validated fields to the fixed clinic inbox',async()=>{
  let sent;
  const r=await handleEnquiry(request({...valid,_cc:'attacker@example.com',_subject:'override'}),{throttle:new Map(),fetcher:async(url,options)=>{sent={url,body:JSON.parse(options.body)};return Response.json({success:'true'});}});
  assert.equal(r.status,200);assert.equal((await r.json()).ok,true);
  assert.equal(sent.url,`https://formsubmit.co/ajax/${ENQUIRY_RECIPIENT}`);
  assert.equal(sent.body._cc,undefined);assert.equal(sent.body._subject,'Riva website enquiry: Skin consultation');
  assert.equal(sent.body._url,'https://skintreatments.rivaskinclinic.com/contact');
  assert.equal(sent.body.email,valid.email);assert.ok(sent.body.reference);
  assert.equal(r.headers.get('cache-control'),'no-store');
});
test('validation rejects malformed and abusive submissions before email delivery',async()=>{
  const values=[null,[],{...valid,name:'x'},{...valid,name:'Injected\r\nheader'},{...valid,email:'a@b.com\r\nbcc:x@y.com'},{...valid,phone:'not a phone'},{...valid,message:'x'.repeat(1501)},{...valid,subject:'Unknown'},{...valid,consent:false},{...valid,website:'bot'}];
  for(const input of values){assert.ok(validateEnquiry(input).error);const r=await handleEnquiry(request(input),{throttle:new Map(),fetcher:()=>assert.fail('must not send')});assert.equal(r.status,400);}
  assert.ok(validateEnquiry({...valid,phone:''}).enquiry);
});
test('endpoint rejects cross-origin requests, unsupported formats, methods and oversized bodies',async()=>{
  assert.equal((await handleEnquiry(request(valid,{origin:'https://unrelated.example'}))).status,403);
  assert.equal((await handleEnquiry(request(valid,{headers:{'content-type':'text/plain'}}))).status,415);
  assert.equal((await handleEnquiry(request(valid,{method:'GET'}))).status,405);
  assert.equal((await handleEnquiry(request({...valid,message:'x'.repeat(11000)}))).status,413);
  const malformed=new Request('https://skintreatments.rivaskinclinic.com/api/enquiries',{method:'POST',headers:{origin:'https://skintreatments.rivaskinclinic.com','content-type':'application/json'},body:'invalid'});
  assert.equal((await handleEnquiry(malformed)).status,400);
});
test('provider failures never return a successful submission',async()=>{
  for(const fetcher of [async()=>{throw new Error('offline')},async()=>new Response('unavailable',{status:503}),async()=>Response.json({success:false}),async()=>Response.json({success:true,message:'Please activate your form'}),async()=>new Response('bad-json')]){
    const r=await handleEnquiry(request(),{throttle:new Map(),fetcher});assert.equal(r.status,502);assert.equal((await r.json()).ok,undefined);
  }
});
test('repeated valid requests are throttled',async()=>{
  const throttle=new Map();const fetcher=async()=>Response.json({success:true});
  for(let i=0;i<5;i++)assert.equal((await handleEnquiry(request(),{throttle,fetcher,now:1000})).status,200);
  assert.equal((await handleEnquiry(request(),{throttle,fetcher,now:1000})).status,429);
  assert.equal((await handleEnquiry(request(),{throttle,fetcher,now:1000+16*60*1000})).status,200);
});
