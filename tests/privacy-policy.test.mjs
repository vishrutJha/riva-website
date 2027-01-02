import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PRIVACY_POLICY_PATH} from '../src/privacyPolicyPath.js';
import {primaryPageMetadata} from '../src/pageMetadata.js';
import {getSitemapEntries,SITE_ORIGIN} from '../src/sitemapData.js';
const read=(p)=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('enquiry consent and footer use an existing same-site privacy route',()=>{
 assert.equal(PRIVACY_POLICY_PATH,'/privacy-policy');
 assert.match(read('app/privacy-policy/page.tsx'),/PrivacyPolicyPage/);
 assert.match(read('src/PrivacyPolicyPage.jsx'),/<h1>Privacy Policy<\/h1>/);
 assert.match(read('src/ContactPage.jsx'),/href=\{PRIVACY_POLICY_PATH\} target="_blank"/);
 assert.match(read('src/SiteChrome.jsx'),/href=\{PRIVACY_POLICY_PATH\}>Privacy Policy/);
 assert.equal(primaryPageMetadata.privacy.alternates.canonical,PRIVACY_POLICY_PATH);
 assert.ok(getSitemapEntries().some(e=>e.url===SITE_ORIGIN+PRIVACY_POLICY_PATH));
});

test('privacy notice separates clinical records from website enquiries and explains access',()=>{
 const page=read('src/PrivacyPolicyPage.jsx');
 assert.match(page,/Digital Personal Data Protection Act, 2023/);
 assert.match(page,/internal clinical recordkeeping/);
 assert.match(page,/verified request to that patient or their authorised representative/);
 assert.match(page,/where required by applicable law/);
 assert.match(page,/website does not store submissions in its own database/);
});
