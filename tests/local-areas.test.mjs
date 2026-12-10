import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {localAreas,localAreaSchema,directionsFrom} from '../src/localAreas.js';
import {getAllTreatments,treatmentCategories} from '../src/treatmentData.js';
import {getTreatmentMetadata,getCategoryMetadata,getTreatmentFaqs} from '../src/treatmentSeo.js';
import {getTreatmentContent} from '../src/treatmentContent/index.js';
import {primaryPageMetadata} from '../src/pageMetadata.js';
import {resolveTreatmentAlias,getTreatmentAliasResponse} from '../src/treatmentAliases.js';
import {searchSite} from '../src/siteSearch.js';
const index=JSON.parse(fs.readFileSync(new URL('../src/siteSearchIndex.json',import.meta.url),'utf8'));
test('all canonical page metadata and treatment consultation answers cover the four nearby areas',()=>{
 assert.deepEqual(localAreas,['Hennur','HBR Layout','Kalyan Nagar','Thanisandra']);
 for(const metadata of [...Object.values(primaryPageMetadata),getCategoryMetadata(),...treatmentCategories.map(getCategoryMetadata),...getAllTreatments().map(getTreatmentMetadata)])for(const area of localAreas)assert.ok(metadata.keywords.some(k=>k.includes(area)),`${metadata.alternates.canonical}: ${area}`);
 for(const treatment of getAllTreatments()){
  const answer=getTreatmentFaqs(treatment,getTreatmentContent(treatment.slug)).at(-1).answer;
  for(const area of localAreas)assert.ok(answer.includes(area));
  assert.ok(answer.includes('Hennur clinic'));
 }
 assert.ok(localAreaSchema.every(area=>area['@type']==='Place'));
});
test('Thanisandra URL spellings consolidate to existing canonical pages and preserve campaigns',()=>{
 for(const treatment of getAllTreatments())for(const location of ['thanisandra','thanisandra-main-road','thannisandra'])for(const prefix of ['/','/treatments/'])assert.equal(resolveTreatmentAlias(`${prefix}${treatment.slug}-in-${location}`),treatment.href);
 const r=getTreatmentAliasResponse(new Request('https://skintreatments.rivaskinclinic.com/pigmentation-treatment-in-thanisandra?utm_source=local'));
 assert.equal(r.status,301);assert.equal(r.headers.get('location'),'https://skintreatments.rivaskinclinic.com/treatments/pigmentation-treatment?utm_source=local');
});
test('area searches find clinic directions and treatment combinations within the local JSON index',()=>{
 for(const area of [...localAreas,'Thannisandra'])assert.equal(searchSite(index,area)[0].href,'/visit',area);
 for(const area of localAreas)assert.ok(searchSite(index,`pigmentation ${area}`).some(i=>i.href==='/treatments/pigmentation-treatment'),area);
 for(const area of localAreas){const url=new URL(directionsFrom(area));assert.equal(url.searchParams.get('destination'),'13.031171,77.6353213');if(area!=='Hennur')assert.equal(url.searchParams.get('origin'),`${area}, Bengaluru`);}
});
