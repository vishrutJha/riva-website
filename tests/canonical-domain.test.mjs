import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE_ORIGIN, LEGACY_PUBLIC_HOSTS } from '../src/siteOrigin.js';
import { getCanonicalHostRedirect } from '../src/canonicalRedirect.js';
import { SITE_ORIGIN as seoOrigin } from '../src/treatmentSeo.js';
import { SITE_ORIGIN as sitemapOrigin, getSitemapEntries, SITEMAP_URL } from '../src/sitemapData.js';
import { SITE_ORIGIN as pageOrigin } from '../src/pageMetadata.js';
import { treatmentEvidence } from '../src/treatmentSchema.js';
import { getTreatmentContent } from '../src/treatmentContent/index.js';

test('all metadata and sitemap helpers share the one www origin', () => {
  assert.equal(SITE_ORIGIN, 'https://www.rivaskinclinic.com');
  assert.equal(seoOrigin, SITE_ORIGIN);
  assert.equal(sitemapOrigin, SITE_ORIGIN);
  assert.equal(pageOrigin, SITE_ORIGIN);
  assert.equal(SITEMAP_URL, SITE_ORIGIN + '/sitemap.xml');
  assert.ok(getSitemapEntries().every(e=>e.url.startsWith(SITE_ORIGIN+'/')));
  assert.equal(treatmentEvidence(getTreatmentContent('acne-scar-treatment')).author.url, SITE_ORIGIN+'/');
});
test('legacy public hosts redirect matching GET and HEAD paths, aliases, query and assets safely', () => {
  for(const hostname of LEGACY_PUBLIC_HOSTS) {
    for(const method of ['GET','HEAD']) {
      for(const [path,destination] of [
        ['/','/'], ['/treatments/acne-scar-treatment?utm_source=instagram','/treatments/acne-scar-treatment?utm_source=instagram'],
        ['/laser-hair-removal-in-bangalore?utm_source=local','/treatments/laser-hair-reduction?utm_source=local'],
        ['/sitemap.xml','/sitemap.xml'], ['/acne-scars/subcision-explainer.mp4','/acne-scars/subcision-explainer.mp4'],
        ['/missing','/missing'], ['//untrusted.example/path','//untrusted.example/path']
      ]) {
        const res=getCanonicalHostRedirect(new Request('https://'+hostname+path,{method}));
        assert.equal(res.status,301);
        assert.equal(res.headers.get('location'),SITE_ORIGIN+destination);
        assert.equal(new URL(res.headers.get('location')).hostname,'www.rivaskinclinic.com');
      }
    }
  }
});
test('canonical host and preview hosts are not redirected; API and POST stay same-origin', () => {
  for(const origin of [SITE_ORIGIN,'http://localhost:4173','https://preview.example','https://www.rivaskinclinic.com.evil.example']) assert.equal(getCanonicalHostRedirect(new Request(origin+'/treatments')),null);
  for(const host of LEGACY_PUBLIC_HOSTS) {
    for(const path of ['/contact','/api/enquiries']) assert.equal(getCanonicalHostRedirect(new Request('https://'+host+path,{method:'POST',body:'test'})),null);
    assert.equal(getCanonicalHostRedirect(new Request('https://'+host+'/api/reviews')),null);
  }
});
