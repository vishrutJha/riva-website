import test from 'node:test';
import assert from 'node:assert/strict';
import {getAllTreatments,getTreatment,treatmentCategories} from '../src/treatmentData.js';
import {getTreatmentContent,treatmentContent} from '../src/treatmentContent/index.js';
import {getTreatmentMetadata,getTreatmentFaqs,getCategoryMetadata} from '../src/treatmentSeo.js';
import {categoryGuides} from '../src/treatmentCategoriesContent.js';
import {resolveTreatmentAlias,getTreatmentAliasResponse,searchLocations,keywordAliases} from '../src/treatmentAliases.js';
const treatments=getAllTreatments();

test('every published treatment has a complete, distinct patient guide',()=>{
  assert.equal(treatments.length,48);
  assert.equal(Object.keys(treatmentContent).length,treatments.length);
  assert.equal(new Set(Object.values(treatmentContent).map(p=>p.summary)).size,treatments.length);
  for(const treatment of treatments){
    const p=getTreatmentContent(treatment.slug);assert.ok(p,treatment.slug);
    for(const key of ['summary','assessment','course','recovery','results','risks'])assert.ok(typeof p[key]==='string'&&p[key].length>90,`${treatment.slug}: ${key}`);
    assert.ok(p.goodFor.length>=3,treatment.slug);
    assert.ok(p.options.length>=2,treatment.slug);
    assert.ok(p.faqs.length>=3,treatment.slug);
    assert.equal(new Set(p.faqs.map(f=>f.question)).size,p.faqs.length);
    const text=JSON.stringify(p);assert.doesNotMatch(text,/\b(TODO|TBD|lorem ipsum)\b/i);
  }
});
test('evidence sources and related routes are valid and do not point to missing guides',()=>{
  for(const t of treatments){const p=getTreatmentContent(t.slug);
    assert.ok(p.sources.length>=2,t.slug);
    for(const source of p.sources){assert.equal(new URL(source.url).protocol,'https:');assert.ok(source.label.length>8);}
    for(const slug of p.alternatives){assert.ok(getTreatment(slug),`${t.slug}: ${slug}`);assert.notEqual(slug,t.slug);}
  }
});
test('all location entries and keyword synonyms resolve directly to existing canonical pages',()=>{
  const entries=[...treatments.map(t=>[t.slug,t.href]),...Object.entries(keywordAliases).map(([alias,slug])=>[alias,getTreatment(slug).href])];
  for(const [keyword,destination] of entries)for(const area of searchLocations)for(const prefix of ['/','/treatments/']){
    assert.equal(resolveTreatmentAlias(`${prefix}${keyword}-in-${area}`),destination);
    assert.equal(resolveTreatmentAlias(destination),null,`redirect loop: ${destination}`);
  }
  for(const t of treatments)assert.equal(resolveTreatmentAlias(t.href),null);
});
test('permanent redirects preserve campaign parameters and do not redirect unknown or unsafe paths',()=>{
  for(const method of ['GET','HEAD']){
    const r=getTreatmentAliasResponse(new Request('https://www.rivaskinclinic.com/pigmentation-treatment-in-kalyan-nagar?utm_source=instagram&campaign=skin',{method}));
    assert.equal(r.status,301);
    assert.equal(r.headers.get('Location'),'https://www.rivaskinclinic.com/treatments/pigmentation-treatment?utm_source=instagram&campaign=skin');
  }
  assert.equal(getTreatmentAliasResponse(new Request('https://example.com/pigmentation-treatment-in-bangalore',{method:'POST'})),null);
  for(const path of ['/missing-treatment-in-bangalore','/treatments/missing-in-hennur','/treatments/acne-treatment/extra','//evil.example/acne-treatment-in-hennur'])assert.equal(resolveTreatmentAlias(path),null);
});
test('metadata and FAQ inventories match canonical guide identities',()=>{
  for(const t of treatments){const m=getTreatmentMetadata(t);assert.equal(m.alternates.canonical,t.href);assert.equal(m.openGraph.url,t.href);assert.ok(m.title.length<=110);assert.ok(m.description.length<=180);
    assert.equal(m.authors[0].name,'Riva Skin, Hair and Aesthetics');
    const faqs=getTreatmentFaqs(t,getTreatmentContent(t.slug));assert.equal(faqs.length,t.slug==='hair-fall-consultation'?15:t.slug==='mnrf'?13:['pigmentation-treatment','melasma-treatment','pattern-hair-loss-treatment','fractional-co2-laser-resurfacing'].includes(t.slug)?9:5);assert.equal(new Set(faqs.map(f=>f.question)).size,faqs.length);
  }
});
test('each category provides a distinct introduction and useful selection questions',()=>{
  assert.equal(Object.keys(categoryGuides).length,6);
  assert.equal(new Set(Object.values(categoryGuides).map(g=>g.answer)).size,6);
  for(const g of Object.values(categoryGuides)){assert.equal(g.decisions.length,3);assert.equal(g.faqs.length,3);}
});

test('directory and category metadata stay concise and point to their canonical collection',()=>{
  for(const category of [undefined,...treatmentCategories]){
    const m=getCategoryMetadata(category);assert.ok(m.description.length<=180);assert.equal(m.alternates.canonical,category?`/treatments/${category.slug}`:'/treatments');assert.equal(m.openGraph.url,m.alternates.canonical);
  }
});
