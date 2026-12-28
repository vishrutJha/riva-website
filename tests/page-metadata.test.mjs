import test from 'node:test';
import assert from 'node:assert/strict';
import {primaryPageMetadata} from '../src/pageMetadata.js';
import {getTreatmentMetadata,getCategoryMetadata} from '../src/treatmentSeo.js';
import {getAllTreatments,treatmentCategories} from '../src/treatmentData.js';
import {treatmentSearchCopy} from '../src/treatmentSearchCopy.js';
import {getSitemapEntries} from '../src/sitemapData.js';
const treatments=getAllTreatments();
const metadata=[...Object.values(primaryPageMetadata),getCategoryMetadata(),...treatmentCategories.map(getCategoryMetadata),...treatments.map(getTreatmentMetadata)];

test('all 58 original treatment and clinic pages have distinct, complete search and sharing metadata',()=>{
  assert.equal(metadata.length,58);
  assert.equal(new Set(metadata.map(m=>m.title)).size,58);
  assert.equal(new Set(metadata.map(m=>m.description)).size,58);
  assert.deepEqual(new Set(metadata.map(m=>m.alternates.canonical)),new Set(getSitemapEntries().map(e=>new URL(e.url).pathname).filter(p=>p!=='/videos'&&!p.startsWith('/videos/'))));
  for(const m of metadata){
    assert.ok(m.title.length>25&&m.title.length<=85,m.title);
    assert.ok(m.description.length>=110&&m.description.length<=180,`${m.alternates.canonical}: ${m.description.length}`);
    assert.match(m.description,/Riva/);assert.match(m.description,/Hennur/);assert.match(m.description,/Bangalore/);
    assert.equal(m.openGraph.title,m.title);assert.equal(m.twitter.title,m.title);
    assert.equal(m.openGraph.description,m.description);assert.equal(m.twitter.description,m.description);
    assert.equal(m.openGraph.url,m.alternates.canonical);
    assert.equal(m.robots.index,true);assert.equal(m.robots.follow,true);
    assert.ok(m.openGraph.images[0].alt);assert.equal(m.twitter.card,'summary_large_image');
    assert.doesNotMatch(m.title+' '+m.description,/\bbest\b|guaranteed|number one|#1/i);
  }
});

test('every treatment uses its own specific summary and an existing canonical destination',()=>{
  assert.deepEqual(new Set(Object.keys(treatmentSearchCopy)),new Set(treatments.map(t=>t.slug)));
  for(const t of treatments){const [name,summary]=treatmentSearchCopy[t.slug];const m=getTreatmentMetadata(t);assert.ok(m.title.includes(name));assert.ok(m.description.startsWith(summary));assert.equal(m.alternates.canonical,t.href);assert.ok(!m.description.includes('Compare options, sessions, recovery, risks and cost factors with Riva’s patient guide.'));}
});
