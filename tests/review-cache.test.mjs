import test from 'node:test';
import assert from 'node:assert/strict';
import {handleReviews,normalizeReviews,REVIEW_FRESH_MS,REVIEW_MAX_AGE_MS} from '../server/reviews.js';
import {readReviewCache,usableReviewCache} from '../src/reviewCache.js';
const now=Date.parse('2026-12-10T10:00:00Z');
const feed={settings:{token:'provider-token-must-not-leak'},user_info:{email:'private@example.com'},bio:{overall_star_rating:'4.8',rating_count:'532'},reviews:[{id:'public-review',reviewer_name:'Example Reviewer',rating:'4',review_date_time:'2026-08-14T18:34:58+08:00',reviewer_link:'https://www.google.com/maps/contrib/123/reviews/',review_text:'<span>Helpful &amp; clear.</span><script>bad()</script>'}]};
const request=()=>new Request('https://riva.example/api/reviews');
function memoryCache(data) {let saved=data;return {match:async()=>saved?Response.json(saved):undefined,put:async(_key,value)=>{saved=await value.json();},value:()=>saved};}
test('reviews cache keeps only public fields and plain text, preserving scores and dates',()=>{
 const data=normalizeReviews(feed,now);
 assert.equal(data.reviews[0].text,'Helpful & clear.');assert.equal(data.reviews[0].rating,4);
 assert.equal(data.rating,4.8);assert.equal(data.count,532);
 assert.ok(!JSON.stringify(data).includes('provider-token'));assert.ok(!JSON.stringify(data).includes('private@example.com'));
 assert.equal(usableReviewCache(data,now),data);
 const unsafe=structuredClone(feed);unsafe.reviews[0].reviewer_link='javascript:alert(1)';
 assert.match(normalizeReviews(unsafe,now).reviews[0].url,/^https:\/\/www.google.com\/maps\//);
});
test('fresh shared cache avoids the provider entirely and cold requests fill cache',async()=>{
 const data=normalizeReviews(feed,now);const cache=memoryCache(data);
 const hit=await handleReviews(request(),{cache,now:now+1000,fetcher:()=>assert.fail('fresh cache must not fetch')});
 assert.equal(hit.status,200);assert.deepEqual(await hit.json(),data);
 const cold=memoryCache();let calls=0;
 const result=await handleReviews(request(),{cache:cold,now,fetcher:async()=>{calls++;return Response.json(feed);}});
 assert.equal(result.status,200);assert.equal(calls,1);assert.deepEqual(cold.value(),data);
 assert.match(result.headers.get('cache-control'),/public, max-age=300/);
});
test('stale reviews return immediately while one background refresh updates cache',async()=>{
 const data=normalizeReviews(feed,now);const cache=memoryCache(data);let finish;let background;
 const upstream=new Promise(resolve=>{finish=resolve;});
 const result=await handleReviews(request(),{cache,now:now+REVIEW_FRESH_MS+1,waitUntil:promise=>{background=promise;},fetcher:()=>upstream});
 assert.equal(result.status,200);assert.equal((await result.json()).fetchedAt,now);
 finish(Response.json(feed));await background;
 assert.equal(cache.value().fetchedAt,now+REVIEW_FRESH_MS+1);
});
test('provider failures preserve last good data, reject expired copies and never cache errors',async()=>{
 const cache=memoryCache(normalizeReviews(feed,now));const offline=async()=>{throw Error('offline');};
 const stale=await handleReviews(request(),{cache,now:now+REVIEW_FRESH_MS+1,fetcher:offline});assert.equal(stale.status,200);
 const expired=await handleReviews(request(),{cache,now:now+REVIEW_MAX_AGE_MS+1,fetcher:offline});assert.equal(expired.status,503);assert.equal(expired.headers.get('cache-control'),'no-store');
 assert.equal(cache.value().fetchedAt,now);
 const noData=await handleReviews(request(),{now,fetcher:async()=>Response.json({reviews:[]})});assert.equal(noData.status,503);
 assert.equal((await handleReviews(new Request(request(),{method:'POST'}))).status,405);
});
test('browser cache tolerates blocked storage, corruption, bad links and expired data',()=>{
 const data=normalizeReviews(feed,now);
 assert.equal(readReviewCache({getItem:()=>{throw Error('blocked');}},now),null);
 assert.equal(readReviewCache({getItem:()=>'{bad'},now),null);
 assert.equal(readReviewCache({getItem:()=>JSON.stringify(data)},now+REVIEW_MAX_AGE_MS+1),null);
 assert.deepEqual(readReviewCache({getItem:()=>JSON.stringify(data)},now+1000),data);
 for(const patch of [{rating:'4.8'},{fetchedAt:now+1000},{reviews:[{...data.reviews[0],url:'https://attacker.example'}]},{reviews:[{...data.reviews[0],date:'invalid'}]}])assert.equal(usableReviewCache({...data,...patch},now),null);
});
