import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { getSitemapEntries, SITE_ORIGIN, SITEMAP_URL } from '../src/sitemapData.js';
import { getAllTreatments, treatmentCategories } from '../src/treatmentData.js';
import { TREATMENT_UPDATED } from '../src/treatmentContent/index.js';
import { videoRegistry, videoPath } from '../src/videoRegistry.js';
import { resolveTreatmentAlias } from '../src/treatmentAliases.js';

const entries = getSitemapEntries();
const paths = entries.map(entry => new URL(entry.url).pathname);

test('sitemap includes every concrete public page and dynamic treatment exactly once', () => {
  const concretePages = readdirSync(new URL('../app/', import.meta.url), {recursive: true})
    .filter(path => path.endsWith('page.tsx') && !path.includes('['))
    .map(path => '/' + path.replace(/(^|\/)page\.tsx$/, ''));
  const expected = new Set([...concretePages, ...getAllTreatments().map(t => t.href), ...videoRegistry.map(videoPath)]);
  assert.deepEqual(new Set(paths), expected);
  assert.equal(paths.length, expected.size);
  assert.equal(entries.length, 59 + videoRegistry.length);
  for (const category of treatmentCategories) assert.ok(paths.includes(`/treatments/${category.slug}`));
});

test('sitemap URLs are canonical, use real content dates and omit redirected aliases', () => {
  for (const entry of entries) {
    const url = new URL(entry.url);
    assert.equal(url.origin, SITE_ORIGIN);
    assert.equal(url.search, '');
    assert.equal(url.hash, '');
    assert.equal(resolveTreatmentAlias(url.pathname), null, entry.url);
    assert.match(entry.lastModified, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(Number.isFinite(Date.parse(entry.lastModified)));
    if (url.pathname === '/treatments/acne-scar-treatment') assert.equal(entry.lastModified, '2026-12-22');
    else if (url.pathname === '/treatments/laser-hair-reduction') assert.equal(entry.lastModified, '2026-12-23');
    else if (url.pathname === '/treatments/pigmentation-treatment') assert.equal(entry.lastModified, '2026-12-24');
    else if (url.pathname === '/treatments/melasma-treatment') assert.equal(entry.lastModified, '2026-12-26');
    else if (['/treatments/gfc-hair-treatment','/treatments/hair-fall-consultation'].includes(url.pathname)) assert.equal(entry.lastModified, '2026-12-29');
    else if (url.pathname === '/treatments/mnrf') assert.equal(entry.lastModified, '2026-12-31');
    else if (url.pathname === '/treatments/fractional-co2-laser-resurfacing') assert.equal(entry.lastModified, '2026-12-30');
    else if (url.pathname === '/treatments/pattern-hair-loss-treatment') assert.equal(entry.lastModified, '2026-12-28');
    else if (url.pathname.startsWith('/treatments')) assert.equal(entry.lastModified, TREATMENT_UPDATED);
  }
  assert.ok(paths.includes('/treatments/sculptra'));
  assert.ok(!paths.includes('/treatments/sculptra-collagen-biostimulation'));
});

test('robots and framework XML route use the same sitemap source', () => {
  assert.equal(SITEMAP_URL, `${SITE_ORIGIN}/sitemap.xml`);
  const robots = readFileSync(new URL('../app/robots.ts', import.meta.url), 'utf8');
  const sitemap = readFileSync(new URL('../app/sitemap.ts', import.meta.url), 'utf8');
  assert.match(robots, /sitemap: \[SITEMAP_URL, VIDEO_SITEMAP_URL\]/);
  assert.match(sitemap, /return getSitemapEntries\(\)/);
});
