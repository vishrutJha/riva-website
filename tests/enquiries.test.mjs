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

test('Resend uses server secrets, fixed recipient and validated reply-to without HTML injection',async()=>{
  let sent;
  const env={RESEND_API_KEY:'test-key-not-a-real-secret',RESEND_FROM:'Riva Website <website@verified.example>'};
  const r=await handleEnquiry(request({...valid,message:'Hello <script>test</script> appointment enquiry.',to:'attacker@example.com',from:'attacker@example.com'}),{env,throttle:new Map(),fetcher:async(url,options)=>{sent={url,options,body:JSON.parse(options.body)};return Response.json({id:'test-email-id'});}});
  assert.equal(r.status,200);
  assert.equal(sent.url,'https://api.resend.com/emails');
  assert.equal(sent.options.headers.Authorization,'Bearer '+env.RESEND_API_KEY);
  assert.match(sent.options.headers['Idempotency-Key'],/^riva-enquiry\//);
  assert.equal(sent.body.from,env.RESEND_FROM);
  assert.deepEqual(sent.body.to,[ENQUIRY_RECIPIENT]);
  assert.equal(sent.body.reply_to,valid.email);
  assert.equal(sent.body.html,undefined);
  assert.ok(sent.body.text.includes('<script>test</script>'));
  assert.ok(!JSON.stringify(await r.json()).includes(env.RESEND_API_KEY));
});

test('Resend failures and incomplete settings cannot silently switch providers or report success',async()=>{
  const env={RESEND_API_KEY:'test-key-not-a-real-secret',RESEND_FROM:'website@verified.example'};
  for(const result of [new Response('Rejected',{status:403}),Response.json({}),Response.json({id:''}),new Response('invalid-json')]){
    let calls=0;
    const r=await handleEnquiry(request(),{env,throttle:new Map(),fetcher:async url=>{calls++;assert.equal(url,'https://api.resend.com/emails');return result;}});
    assert.equal(r.status,502);assert.equal(calls,1);
  }
  for(const config of [{RESEND_API_KEY:'test-key'}, {RESEND_FROM:'website@verified.example'}, {...env,RESEND_FROM:'bad\r\nheader'}]){
    const r=await handleEnquiry(request(),{env:config,throttle:new Map(),fetcher:()=>assert.fail('must not send incomplete configuration')});
    assert.equal(r.status,502);
  }
});
