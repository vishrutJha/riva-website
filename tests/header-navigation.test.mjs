import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {getVideoSearchEntries} from '../src/videoRegistry.js';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('primary header prioritizes patient actions, not video promotion',()=>{
 const chrome=read('src/SiteChrome.jsx');
 const header=chrome.slice(chrome.indexOf('export function SiteHeader'),chrome.indexOf('export function ClinicMap'));
 const nav=header.match(/<nav id="riva-main-navigation"[\s\S]*?<\/nav>/)?.[0];
 assert.ok(nav);
 assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),['/treatments','/dermatologist-in-bangalore','/contact']);
 assert.doesNotMatch(header,/href="\/videos"/);
 assert.match(header,/<SiteSearch onOpen=\{closeMenu\}/);
 assert.match(header,/<\/nav>\s*<a className="site-chrome-header-book[^"]+" href=\{bookingHref\}[^>]*aria-label="Book appointment"/);
 assert.match(header,/aria-expanded=\{menuOpen\}/);
 const css=read('src/clinic.css');
 assert.match(css,/\.site-chrome-header-book\.riva-button\s*\{\s*min-height:44px/);
 assert.match(css,/\.site-chrome-header-book \.site-chrome-book-short\s*\{\s*display:inline/);
});
test('video library remains linked contextually and available through search',()=>{
 const footer=read('src/SiteChrome.jsx').split('export function SiteFooter')[1];
 assert.match(footer,/href="\/videos">Treatment videos/);
 assert.match(read('src/ClinicHome.jsx'),/href="\/videos">Watch treatment videos/);
 assert.ok(getVideoSearchEntries().some(x=>x.href==='/videos'));
});
