import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
import { getTreatmentContent } from '../src/treatmentContent/index.js';
import { treatmentEvidence } from '../src/treatmentSchema.js';
import { getTreatmentMetadata, getTreatmentFaqs } from '../src/treatmentSeo.js';
import { getTreatment } from '../src/treatmentData.js';

const read = path => readFileSync(new URL(path, import.meta.url));
const guide = read('../src/PatternHairLossGuideParts.jsx').toString();
const page = read('../src/TreatmentDetail.jsx').toString();
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

test('pattern hair loss is scoped to its own page with accessible, approved video', () => {
  assert.match(page, /const isPatternHairLoss = treatment.slug === "pattern-hair-loss-treatment"/);
  assert.match(page, /isPatternHairLoss && <PatternHairLossExplainer\/>/);
  assert.match(page, /isPatternHairLoss && <PatternHairLossReview\/>/);
  assert.match(guide, /id="why-hair-becomes-finer"/);
  assert.match(guide, /id="what-progress-means"/);
  assert.match(guide, /<video controls playsInline muted preload="metadata" poster="\/pattern-hair-loss-treatment\/follicle-miniaturisation-poster.png"/);
  assert.doesNotMatch(guide, /<video[^>]*(?:autoPlay|loop)/);
  assert.match(guide, /aria-describedby="pattern-hair-loss-video-caption pattern-hair-loss-video-description"/);
  assert.match(guide, /id="pattern-hair-loss-video-description"/);
  assert.match(guide, /href=\{APPOINTMENT_URL\}.*Book a hair and scalp consultation at Riva, Hennur/);
  assert.match(guide, /<source src="\/pattern-hair-loss-treatment\/follicle-miniaturisation.mp4" type="video\/mp4"/);
  const video = read('../public/pattern-hair-loss-treatment/follicle-miniaturisation.mp4');
  assert.equal(video.length, 873332);
  assert.ok(video.length < 1000000);
  assert.equal(video.toString('ascii',4,8),'ftyp');
  assert.equal(hash(video),'e0ef526a93862fadcb5665074524140a7b2142023020b7663ed55e6ba6c90bb9');
  const poster = read('../public/pattern-hair-loss-treatment/follicle-miniaturisation-poster.png');
  assert.equal(poster.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(hash(poster),'fcf0cf27baddca5abfce6c3f07f9157974e160b597c3b52000aebcb5bd1f93a3');
});

test('pattern hair-loss FAQ, sources, and update date are page-specific', () => {
  const treatment = getTreatment('pattern-hair-loss-treatment');
  const profile = getTreatmentContent(treatment.slug);
  const faqs = getTreatmentFaqs(treatment,profile);
  assert.equal(faqs.length,9);
  assert.equal(profile.faqs.length,7);
  for (const question of [
    'Can I have pattern hair loss if I hardly notice any hairs falling?',
    'Can minoxidil initially make shedding worse?',
    'Can I have pattern hair loss if neither parent is visibly bald?',
    'Do I need a different plan if I am trying to conceive or breastfeeding?'
  ]) assert.ok(faqs.some(f=>f.question===question));
  assert.match(page, /mainEntity: faqs\.map/);
  assert.match(page, /faqs\.map\(f=>/);
  assert.ok(profile.sources.some(s=>s.url==='https://dermnetnz.org/topics/trichoscopy-of-generalised-noncicatricial-hair-loss'));
  assert.ok(profile.sources.some(s=>s.url==='https://dermnetnz.org/topics/female-pattern-hair-loss'));
  assert.equal(treatmentEvidence(profile).dateModified,'2026-12-28');
  assert.equal(getTreatmentMetadata(treatment).openGraph.modifiedTime,'2026-12-28T00:00:00+05:30');
  assert.equal(getTreatmentContent('hair-fall-consultation').updatedAt,'2026-12-29');
  assert.equal(getTreatmentContent('alopecia-treatment').updatedAt,undefined);
});
