import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {searchSite} from '../src/siteSearch.js';
import {getVideoSearchEntries,videoRegistry} from '../src/videoRegistry.js';
import {getSitemapEntries} from '../src/sitemapData.js';
const index=[...JSON.parse(fs.readFileSync(new URL('../src/siteSearchIndex.json',import.meta.url),'utf8')),...getVideoSearchEntries()];
test('search index covers all canonical pages once without alias or external destinations',()=>{
 assert.equal(index.length,60+videoRegistry.length);assert.equal(new Set(index.map(i=>i.href)).size,index.length);
 assert.deepEqual(new Set(index.map(i=>i.href)),new Set(getSitemapEntries().map(i=>new URL(i.url).pathname)));
 for(const item of index){assert.ok(item.title&&item.description&&item.category);assert.ok(item.href.startsWith('/')&&!item.href.startsWith('//'));}
});
test('search finds concerns, procedure synonyms and clinic information',()=>{
 for(const [query,path] of [['pimple scars','/treatments/acne-scar-treatment'],['laser hair removal','/treatments/laser-hair-reduction'],['hairfall','/treatments/hair-fall-consultation'],['clinic hours','/visit'],['phone','/contact'],['Priyanka','/dermatologist-in-bangalore'],['rf microneedling','/treatments/mnrf'],['botox','/treatments/wrinkle-relaxers']]) assert.ok(searchSite(index,query).some(i=>i.href===path),query);
 assert.deepEqual(searchSite(index,'zzzznotarealterm'),[]);
 assert.equal(searchSite(index,'ACNE-SCAR').some(i=>i.href==='/treatments/acne-scar-treatment'),true);
});
test('search respects filters and does not treat punctuation as executable content',()=>{
 assert.ok(searchSite(index,'hair','treatment').every(i=>i.kind==='treatment'));
 assert.ok(searchSite(index,'clinic','page').every(i=>i.kind==='page'));
 assert.ok(searchSite(index,'laser','video').some(i=>i.href==='/videos/how-laser-hair-reduction-works'));
 assert.equal(searchSite(index,'','video').length,videoRegistry.length+1);
 assert.ok(searchSite(index,'').length>0);assert.ok(searchSite(index,'a').length<=12);
 assert.deepEqual(searchSite(index,'<script>alert(1)</script>'),[]);
});
