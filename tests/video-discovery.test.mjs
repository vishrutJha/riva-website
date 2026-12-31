import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {getTreatment} from '../src/treatmentData.js';
import {SITE_ORIGIN} from '../src/siteOrigin.js';
import {VIDEO_LIBRARY_UPDATED, videoRegistry,videoPath,videoUrl,mediaUrl,videoDuration,getVideo,getTreatmentVideo,getVideoSearchEntries,treatmentPathForVideo} from '../src/videoRegistry.js';
import {getVideoSchema,getVideoMetadata,videoHubMetadata,renderVideoSitemap,renderVideoFeed,VIDEO_SITEMAP_URL,VIDEO_FEED_URL} from '../src/videoDiscovery.js';
import {getSitemapEntries} from '../src/sitemapData.js';
const read=path=>readFileSync(new URL('../'+path,import.meta.url));
test('only explicitly released videos with unique routes, media and accurate basic file metadata enter the registry',()=>{
  assert.ok(videoRegistry.length>=6);
  for(const key of ['id','watchSlug','treatmentSlug','title','description','contentPath','posterPath'])assert.equal(new Set(videoRegistry.map(v=>v[key])).size,videoRegistry.length,key);
  for(const v of videoRegistry){
    assert.match(v.watchSlug,/^[a-z0-9-]+$/);assert.ok(getTreatment(v.treatmentSlug));
    assert.equal(getVideo(v.watchSlug),v);assert.equal(getTreatmentVideo(v.treatmentSlug),v);
    assert.match(v.firstPublishedAt,/^\d{4}-\d{2}-\d{2}$/);assert.ok(Number.isFinite(Date.parse(v.firstPublishedAt)));
    assert.match(v.watchModifiedAt,/^\d{4}-\d{2}-\d{2}$/);assert.ok(v.firstPublishedAt<=v.watchModifiedAt && v.watchModifiedAt<=VIDEO_LIBRARY_UPDATED);
    assert.ok(v.transcript.length>=3);assert.ok(v.sources.every(s=>s.url.startsWith('https://')));
    const data=read('public'+v.contentPath);assert.equal(data.byteLength,v.byteLength);assert.equal(data.subarray(4,8).toString(),'ftyp');
    const png=read('public'+v.posterPath);assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(png.readUInt32BE(16),v.width);assert.equal(png.readUInt32BE(20),v.height);
  }
  assert.equal(getVideo('missing-video'),undefined);
});
test('each watch page metadata and structured data refer to the same actual approved video',()=>{
  assert.equal(videoHubMetadata.alternates.canonical,'/videos');
  const all=getSitemapEntries().map(e=>e.url);
  assert.ok(all.includes(SITE_ORIGIN+'/videos'));
  for(const v of videoRegistry){
    const m=getVideoMetadata(v), g=getVideoSchema(v)['@graph'];
    const o=g.find(x=>x['@type']==='VideoObject');const page=g.find(x=>x['@type']==='WebPage');
    assert.ok(m.title.startsWith(v.title));assert.equal(m.description,v.description);assert.equal(m.alternates.canonical,videoPath(v));
    assert.equal(m.openGraph.videos[0].url,mediaUrl(v.contentPath));assert.equal(m.openGraph.images[0].url,mediaUrl(v.posterPath));
    assert.equal(o.name,v.title);assert.equal(o.description,v.description);assert.deepEqual(o.thumbnailUrl,[mediaUrl(v.posterPath)]);assert.equal(o.uploadDate,v.firstPublishedAt);assert.equal(o.duration,videoDuration(v));assert.equal(o.contentUrl,mediaUrl(v.contentPath));assert.equal(o.url,videoUrl(v));assert.equal(page.mainEntity['@id'],o['@id']);assert.ok(!('embedUrl' in o));assert.ok(!('interactionStatistic' in o));
    assert.ok(all.includes(videoUrl(v)));assert.ok(all.includes(SITE_ORIGIN+treatmentPathForVideo(v)));
  }
  assert.equal(getVideoSearchEntries().length,videoRegistry.length+1);
});
test('video XML and mRSS use identical registry values, escape XML and point to correct canonical watch pages',()=>{
  const sitemap=renderVideoSitemap(),feed=renderVideoFeed();
  assert.match(sitemap,/xmlns:video="http:\/\/www.google.com\/schemas\/sitemap-video\/1.1"/);assert.match(feed,/xmlns:media="http:\/\/search.yahoo.com\/mrss\//);
  assert.equal((sitemap.match(/<video:video>/g)||[]).length,videoRegistry.length);assert.equal((feed.match(/<item>/g)||[]).length,videoRegistry.length);
  for(const v of videoRegistry){
    assert.ok(sitemap.includes('<loc>'+videoUrl(v)+'</loc>'));assert.ok(sitemap.includes('<video:content_loc>'+mediaUrl(v.contentPath)+'</video:content_loc>'));assert.ok(sitemap.includes('<video:thumbnail_loc>'+mediaUrl(v.posterPath)+'</video:thumbnail_loc>'));
    assert.ok(feed.includes('<link>'+videoUrl(v)+'</link>'));assert.ok(feed.includes('url="'+mediaUrl(v.contentPath)+'"'));assert.ok(feed.includes('url="'+mediaUrl(v.posterPath)+'"'));
  }
  assert.ok(!sitemap.includes('skintreatments.rivaskinclinic.com'));assert.ok(!feed.includes('skintreatments.rivaskinclinic.com'));assert.ok(feed.includes(VIDEO_FEED_URL));assert.equal(VIDEO_SITEMAP_URL,SITE_ORIGIN+'/video-sitemap.xml');
  const special={...videoRegistry[0],title:'A & B < C > D "hello"'};assert.match(renderVideoSitemap([special]),/A &amp; B &lt; C &gt; D &quot;hello&quot;/);assert.match(renderVideoFeed([special]),/A &amp; B &lt; C &gt; D &quot;hello&quot;/);
});
test('watch component and treatment links meet accessibility and crawling contract',()=>{
  const watch=read('src/VideoLibrary.jsx').toString();const link=read('src/TreatmentVideoLink.jsx').toString();
  assert.match(watch,/<video controls playsInline muted preload="metadata"/);
  assert.doesNotMatch(watch,/<video[^>]*(?:autoPlay|loop)/);assert.match(watch,/aria-describedby="riva-watch-caption riva-watch-transcript"/);
  assert.match(watch,/src=\{video.contentPath\}/);assert.match(watch,/href=\{treatmentPathForVideo\(video\)\}/);assert.match(watch,/href=\{APPOINTMENT_URL\}/);
  assert.match(link,/href=\{videoPath\(video\)\}/);
  for(const [file,slug] of [['AcneScarTreatmentDetail.jsx','acne-scar-treatment'],['LaserHairReduction.jsx','laser-hair-reduction'],['PigmentationGuideParts.jsx','pigmentation-treatment'],['MelasmaGuideParts.jsx','melasma-treatment'],['HairFallGuideParts.jsx','hair-fall-consultation'],['PatternHairLossGuideParts.jsx','pattern-hair-loss-treatment'],['GfcTreatmentDetail.jsx','gfc-hair-treatment'],['FractionalCo2GuideParts.jsx','fractional-co2-laser-resurfacing'],['MnrfTreatmentDetail.jsx','mnrf']])assert.ok(read('src/'+file).toString().includes(`<TreatmentVideoLink slug="${slug}"/>`));
});
