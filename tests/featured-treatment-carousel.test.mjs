import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getTreatment, treatmentCategories } from '../src/treatmentData.js';
import { featuredTreatmentSlides as slides } from '../src/featuredTreatmentSlides.js';
const component=readFileSync(new URL('../src/FeaturedTreatments.jsx',import.meta.url),'utf8');
const css=readFileSync(new URL('../src/clinic.css',import.meta.url),'utf8');
test('carousel puts hair fall, clinical skin concerns and pigmentation ahead of procedure-only cards',()=>{
  assert.equal(slides[0].slug,'hair-fall-consultation');
  assert.equal(slides[1].href,'/treatments/clinical-dermatology');
  assert.equal(slides[1].image,'clinical-eczema');
  assert.equal(slides[2].slug,'pigmentation-treatment');
  assert.match(slides[1].tag,/Acne.*Eczema.*Psoriasis.*Infections/);
  const targets=slides.map(s=>s.href||getTreatment(s.slug).href);
  assert.equal(new Set(targets).size,targets.length);
  for(const s of slides){
    if(s.slug) assert.ok(getTreatment(s.slug));
    else assert.ok(treatmentCategories.some(c=>s.href==='/treatments/'+c.slug));
    for(const w of [480,720]){
      const bytes=readFileSync(new URL(`../public/featured/${s.image}-detail-${w}.webp`,import.meta.url));
      assert.equal(bytes.toString('ascii',0,4),'RIFF');
      assert.equal(bytes.toString('ascii',8,12),'WEBP');
      assert.ok(bytes.length<100000);
    }
  }
  for(const slug of ['laser-hair-reduction','acne-scar-treatment','hydrofacial','laser-tattoo-removal','mnrf']) assert.ok(slides.some(s=>s.slug===slug));
});
test('carousel is user-controlled, accessible and touch friendly without a play toggle',()=>{
  assert.doesNotMatch(component,/setInterval|setPlaying|featured-play|aria-pressed/);
  assert.match(component,/onScroll=\{updatePosition\}/);
  assert.match(component,/Previous featured treatment/);
  assert.match(component,/Next featured treatment/);
  assert.match(component,/disabled=\{active===0\}/);
  assert.match(component,/disabled=\{active>=stopCount-1\}/);
  assert.match(component,/prefers-reduced-motion/);
  assert.match(component,/ArrowRight/);
  assert.match(component,/ArrowLeft/);
  assert.match(component,/Swipe to explore/);
  assert.match(component,/loading=\{i<3\?"eager":"lazy"\}/);
  assert.match(css,/\.featured-controls button \{ width:44px; height:44px; \}/);
  assert.match(css,/\.featured-pagination \{ display:none; \}/);
  assert.match(css,/scroll-snap-type:x mandatory/);
});
