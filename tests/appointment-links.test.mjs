import { readFileSync,readdirSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { APPOINTMENT_URL,APPOINTMENT_MESSAGE,CLINIC_WHATSAPP_NUMBER } from '../src/appointmentLinks.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('booking opens the verified Riva WhatsApp number with an editable appointment request',()=>{
 const url=new URL(APPOINTMENT_URL);assert.equal(url.protocol,'https:');assert.equal(url.hostname,'wa.me');assert.equal(url.pathname,'/917259218282');assert.equal(CLINIC_WHATSAPP_NUMBER,'917259218282');assert.equal(url.searchParams.get('text'),APPOINTMENT_MESSAGE);assert.match(APPOINTMENT_MESSAGE,/available appointment slots/);
 const chrome=read('src/SiteChrome.jsx');assert.match(chrome,/export \{ APPOINTMENT_URL \} from ".\/appointmentLinks\.js"/);assert.match(chrome,/aria-label="Book appointment via WhatsApp"/);
 const sculptra=read('src/App.jsx');assert.doesNotMatch(sculptra,/bookingHref="#consultation"/);assert.match(sculptra,/href=\{bookingHref\}[^>]*>\s*Request a consultation/);
 const contact=read('src/ContactPage.jsx');assert.match(contact,/clinic team confirms availability and your appointment directly/);
 for (const p of readdirSync(new URL('../src/',import.meta.url)))if(/\.(jsx|js)$/.test(p))assert.doesNotMatch(read('src/'+p),/https:\/\/www\.eka\.care\/doctor\//,p);
});
