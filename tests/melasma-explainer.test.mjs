import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
import { getTreatmentContent } from '../src/treatmentContent/index.js';
import { treatmentEvidence } from '../src/treatmentSchema.js';
import { getTreatmentMetadata, getTreatmentFaqs } from '../src/treatmentSeo.js';
import { getTreatment } from '../src/treatmentData.js';

const read = path => readFileSync(new URL(path, import.meta.url));
const guide = read('../src/MelasmaGuideParts.jsx').toString();
const page = read('../src/TreatmentDetail.jsx').toString();
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

test('melasma guide is scoped, accessible and uses the approved lightweight assets', () => {
  assert.match(page, /const isMelasma = treatment.slug === "melasma-treatment"/);
  assert.match(page, /isMelasma && <MelasmaMaintenanceExplainer\/>/);
  assert.match(page, /isMelasma && <MelasmaMaintenanceReview\/>/);
  assert.match(page, /\['why-melasma-needs-maintenance','Why maintenance matters'\]/);
  assert.match(page, /\['melasma-maintenance-review','Maintenance review'\]/);
  assert.match(guide, /id="why-melasma-needs-maintenance"/);
  assert.match(guide, /id="melasma-maintenance-review"/);
  assert.match(guide, /<video controls playsInline muted preload="none" poster="\/melasma-treatment\/melasma-explainer-poster.png"/);
  assert.doesNotMatch(guide, /<video[^>]*(?:autoPlay|loop)/);
  assert.match(guide, /aria-describedby="melasma-video-caption melasma-video-description"/);
  assert.match(guide, /id="melasma-video-description"/);
  assert.match(guide, /<source src="\/melasma-treatment\/melasma-explainer.mp4" type="video\/mp4"/);
  const video = read('../public/melasma-treatment/melasma-explainer.mp4');
  assert.equal(video.length,530665);
  assert.equal(video.toString('ascii',4,8),'ftyp');
  assert.equal(hash(video),'ef33dceaaf0e638b97d51701d1a20c09b38b6c9a4a1a6be7031456598519c9d9');
  const poster = read('../public/melasma-treatment/melasma-explainer-poster.png');
  assert.equal(poster.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(hash(poster),'5a21bb1934e63599c642e77ab86b4fc0f430e8e44dde16ac6d50ffe8ec13ff4f');
});

test('melasma FAQ inventory, reference sources and page-specific date are consistent', () => {
  const treatment = getTreatment('melasma-treatment');
  const profile = getTreatmentContent(treatment.slug);
  const faqs = getTreatmentFaqs(treatment,profile);
  assert.equal(faqs.length,9);
  assert.equal(profile.faqs.length,7);
  for (const question of ['Can I stop all treatment as soon as my patches look lighter?', 'How should I take photographs to judge improvement?', 'What if a prescribed product stings or makes my skin red?', 'Can I wear makeup over my melasma treatment?']) assert.ok(faqs.some(f=>f.question===question));
  assert.match(page, /mainEntity: faqs\.map/);
  assert.match(page, /faqs\.map\(f=>/);
  assert.ok(profile.sources.some(s=>s.url==='https://www.aad.org/public/diseases/a-z/melasma-overview'));
  assert.ok(profile.sources.some(s=>s.url==='https://dermnetnz.org/topics/melasma'));
  assert.equal(treatmentEvidence(profile).dateModified,'2026-12-26');
  assert.equal(getTreatmentMetadata(treatment).openGraph.modifiedTime,'2026-12-26T00:00:00+05:30');
  assert.equal(getTreatmentContent('pigmentation-treatment').updatedAt,'2026-12-24');
  assert.equal(getTreatmentContent('eczema-treatment').updatedAt,undefined);
});
