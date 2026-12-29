import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
import { getTreatmentContent } from '../src/treatmentContent/index.js';
import { treatmentEvidence } from '../src/treatmentSchema.js';
import { getTreatmentMetadata, getTreatmentFaqs } from '../src/treatmentSeo.js';
import { getTreatment } from '../src/treatmentData.js';

const read = path => readFileSync(new URL(path, import.meta.url));
const guide = read('../src/HairFallGuideParts.jsx').toString();
const page = read('../src/TreatmentDetail.jsx').toString();
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

test('hair fall explainer uses approved media, readable type descriptions and consultation CTA', () => {
  assert.match(page, /const isHairFall = treatment.slug === "hair-fall-consultation"/);
  assert.match(page, /isHairFall && <HairFallConsultationExplainer\/>/);
  assert.match(page, /isHairFall && <HairFallConsultationPlan\/>/);
  assert.match(guide, /id="hair-fall-consultation-walkthrough"/);
  assert.match(guide, /id="hair-fall-consultation-plan"/);
  assert.match(guide, /<video controls playsInline muted preload="none" poster="\/hair-fall-consultation\/hair-loss-types-poster.png"/);
  assert.doesNotMatch(guide, /<video[^>]*(?:autoPlay|loop)/);
  assert.match(guide, /aria-describedby="hair-fall-video-caption hair-fall-video-description"/);
  assert.match(guide, /id="hair-fall-video-description"/);
  assert.match(guide, /<source src="\/hair-fall-consultation\/hair-loss-types.mp4" type="video\/mp4"/);
  for (const name of ['Telogen effluvium','Pattern hair loss','Alopecia areata','Traction alopecia']) assert.ok(guide.includes(name));
  assert.match(guide, /href=\{APPOINTMENT_URL\}.*Book a hair and scalp consultation at Riva, Hennur/);
  const video = read('../public/hair-fall-consultation/hair-loss-types.mp4');
  assert.equal(video.length, 894428);
  assert.ok(video.length < 1000000);
  assert.equal(video.toString('ascii',4,8),'ftyp');
  assert.equal(hash(video),'0e1e31be79f52e416c148bacc7dfc1f20621e3db4286a26e4cf779805b28b151');
  const poster = read('../public/hair-fall-consultation/hair-loss-types-poster.png');
  assert.equal(poster.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(hash(poster),'ad3e4a474a5183f032fd2bfaf45b8fe3ce5fb4a4d0fc9ddeab6012d6dd904822');
});

test('hair fall FAQ inventory, evidence and page-specific date match the guide', () => {
  const treatment = getTreatment('hair-fall-consultation');
  const profile = getTreatmentContent(treatment.slug);
  const faqs = getTreatmentFaqs(treatment,profile);
  assert.equal(faqs.length,15);
  assert.equal(profile.faqs.length,13);
  for (const question of ['Can I come without previous photographs or blood-test reports?', 'Is it worth coming if the shedding has already slowed?', 'Why might a dermatologist check my eyebrows or nails as well as my scalp?', 'Should I bring the list of products I use on my hair?']) assert.ok(faqs.some(f=>f.question===question));
  assert.match(page, /mainEntity: faqs\.map/);
  assert.match(page, /faqs\.map\(f=>/);
  assert.ok(profile.sources.some(s=>s.url==='https://dermnetnz.org/topics/telogen-effluvium'));
  assert.ok(profile.sources.some(s=>s.url==='https://dermnetnz.org/topics/traction-alopecia'));
  assert.equal(treatmentEvidence(profile).dateModified,'2026-12-29');
  assert.equal(getTreatmentMetadata(treatment).openGraph.modifiedTime,'2026-12-29T00:00:00+05:30');
  assert.equal(getTreatmentContent('pattern-hair-loss-treatment').updatedAt,'2026-12-28');
  assert.equal(getTreatmentContent('alopecia-treatment').updatedAt,undefined);
  assert.equal(getTreatmentContent('melasma-treatment').updatedAt,'2026-12-26');
});

test('expanded hair-fall guide includes cause table, safe service descriptions and doctor-led pathway', async () => {
 const {hairFallCauses,hairFallSigns,hairFallApproach} = await import('../src/hairFallGuideContent.js');
 assert.equal(hairFallCauses.length,10);
 assert.equal(hairFallSigns.length,3);
 assert.equal(hairFallApproach.length,4);
 assert.ok(hairFallCauses.every(row=>row.cause&&row.clue&&row.assessment));
 assert.match(guide, /<table className="hair-fall-causes-table" role="table">/);
 assert.match(guide, /scope="row" role="rowheader"/);
 assert.match(guide, /hair-table-mobile-label/);
 assert.match(guide, /id="why-riva"/);
 assert.match(guide, /MD DVL · DNB Dermatology · MRCP SCE Dermatology/);
 assert.match(guide, /href="\/dermatologist-in-bangalore"/);
 const profile = getTreatmentContent('hair-fall-consultation');
 for(const service of ['PRP','GFC','Growth factor mesotherapy','Dutaxome therapy','Exosomes','Injectable PRF','Scalp threads','Hair transplantation']) assert.ok(profile.options.some(o=>o.name.includes(service)), service);
 assert.match(profile.options.find(o=>o.name==='Exosomes').detail,/routine commercial use is not recommended/);
 for(const option of profile.options) for(const link of option.links||[]) assert.ok(getTreatment(link.href.split('/').at(-1)),link.href);
 const meta=getTreatmentMetadata(getTreatment('hair-fall-consultation'));
 assert.match(meta.title,/Hair Fall & Hair Loss Treatment in Hennur, Bangalore/);
 assert.equal(meta.alternates.canonical,'/treatments/hair-fall-consultation');
 assert.match(page, /isHairFall && <HairFallSymptomsAndCauses\/>/);
 assert.match(page, /isHairFall && <HairFallRivaApproach\/>/);
});
