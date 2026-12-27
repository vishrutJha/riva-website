import assert from 'node:assert/strict';
import {getAllTreatments,treatmentCategories} from '../src/treatmentData.js';
const base=process.argv[2] || 'http://127.0.0.1:4173';
import { SITE_ORIGIN as origin } from '../src/siteOrigin.js';
const paths=['/treatments',...treatmentCategories.map(t=>'/treatments/'+t.slug),...getAllTreatments().map(t=>t.href)];
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&#x27;',"'").replaceAll('&quot;','"').replaceAll('&#39;',"'");
let checked=0;
for(let i=0;i<paths.length;i+=4){await Promise.all(paths.slice(i,i+4).map(async path=>{
 const response=await fetch(base+path);assert.equal(response.status,200,path);
 const html=await response.text();
 assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,`${path}: H1`);
 const canonicals=[...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*>/g)].map(m=>decode(m[1]));
 assert.deepEqual(canonicals,[origin+path],`${path}: canonical`);
 const scripts=[...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
 assert.ok(scripts.length,path+': schema missing');
 const nodes=scripts.flatMap(s=>s['@graph']||[s]);
 const faqs=nodes.filter(n=>n['@type']==='FAQPage').flatMap(n=>n.mainEntity);
 assert.ok(faqs.length>=3,path+': FAQs missing');
 assert.ok(html.includes('Sources and further reading')||html.includes('Questions before choosing care.'),path+': evidence or category guidance missing');
 assert.ok(/Updated\s+(?:<time[^>]*>)?[^<]*December 2026|dateModified/.test(html),path+': content provenance missing');
 assert.ok(html.includes('Hennur'),path+': clinic locality missing');
 checked++;
 }));}
for(const path of ['/pigmentation-treatment-in-bangalore?utm_source=ai','/treatments/pigmentation-treatment-in-hennur','/treatments/pigmentation-treatment-in-kalyan-nagar','/laser-hair-removal-in-bangalore','/treatments/botox-treatment-in-kalyan-nagar']){
 const r=await fetch(base+path,{redirect:'manual'});assert.equal(r.status,301,path);
 assert.ok(r.headers.get('location')?.startsWith(base+'/treatments/'),path+': location');
 if(path.includes('utm_source'))assert.ok(r.headers.get('location').includes('utm_source=ai'));
}
const robots=await fetch(base+'/robots.txt');assert.equal(robots.status,200,'robots');assert.ok((await robots.text()).includes('Sitemap:'));
const sitemap=await fetch(base+'/sitemap.xml');assert.equal(sitemap.status,200,'sitemap');
const xml=await sitemap.text();const urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(urls.length,new Set(urls).size,'sitemap duplicate URLs');
assert.ok(urls.includes(origin+'/treatments/pigmentation-treatment'));
assert.ok(urls.every(u=>!/-in-(bangalore|hennur|kalyan-nagar)/.test(u)),'sitemap should contain canonical URLs, not aliases');
const llms=await fetch(base+'/llms.txt');assert.equal(llms.status,200);assert.ok((await llms.text()).includes('Canonical policy:'));
console.log(`Verified ${checked} rendered treatment/directory pages; alias HTTP 301s, robots, canonical-only sitemap and AI navigation index.`);
