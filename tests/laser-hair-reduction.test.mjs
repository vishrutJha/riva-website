import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { getTreatmentContent } from '../src/treatmentContent/index.js';
import { treatmentEvidence } from '../src/treatmentSchema.js';
import { getTreatmentMetadata } from '../src/treatmentSeo.js';
import { getTreatment } from '../src/treatmentData.js';
const read = name => readFileSync(new URL(name, import.meta.url));
const page = read('../src/LaserHairReduction.jsx').toString();
test('LHR explainer is opt-in, silent, accessible and under one decimal megabyte', () => {
  assert.match(page, /<video controls playsInline muted preload="none" poster="\/laser-hair-reduction\/root-mechanism-poster.png"/);
  assert.doesNotMatch(page, /<video[^>]*autoPlay/);
  assert.match(page, /aria-describedby="laser-video-caption laser-video-description"/);
  assert.match(page, /<source src="\/laser-hair-reduction\/root-mechanism.mp4" type="video\/mp4"/);
  assert.match(page, /4–8 sessions/);
  assert.match(page, /not Reveal-specific outcomes or fixed Riva protocols/);
  const video = read('../public/laser-hair-reduction/root-mechanism.mp4');
  assert.equal(video.length, 953714);
  assert.ok(video.length < 1000000);
  assert.equal(video.toString('ascii', 4, 8), 'ftyp');
  assert.equal(read('../public/laser-hair-reduction/root-mechanism-poster.png').subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
});
test('four new FAQs share accordion and FAQPage inventory and remain in HTML', () => {
  for (const q of ['Why do I still see hair after my laser session?', 'What if I miss a scheduled session?', 'Can laser treat hair caused by hormonal changes?', 'Can laser sometimes make hair growth worse?']) assert.ok(page.includes(q));
  assert.match(page, /mainEntity: \[\.\.\.faqs, \.\.\.\(profile\?\.faqs \|\| \[\]\)\]/);
  assert.match(page, /faqs\.map\(\(item, index\)/);
  assert.match(page, /hidden=\{!open\}/);
});
test('LHR has a distinct modification date and evidence sources', () => {
  const profile = getTreatmentContent('laser-hair-reduction');
  assert.equal(treatmentEvidence(profile).dateModified, '2026-12-23');
  assert.equal(getTreatmentMetadata(getTreatment('laser-hair-reduction')).openGraph.modifiedTime, '2026-12-23T00:00:00+05:30');
  assert.ok(profile.sources.some(s => s.url.includes('mayoclinic.org')));
  assert.ok(profile.sources.some(s => s.url.endsWith('34057666/')));
});
