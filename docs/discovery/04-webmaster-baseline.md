# Webmaster submission and baseline checklist

This is a one-time setup with weekly reporting. It does not authorize external submissions, account changes, or collection of personal data beyond the owner's approval.

## Prerequisites and status

- [x] Production canonical: https://www.rivaskinclinic.com; legacy redirects verified 28 Dec 2026.
- [x] Video hub, six initial watch pages, structured data and both feeds released and verified at production URLs on 28 Dec 2026.
- [ ] Authenticated access to the correct Riva property in Google Search Console and Bing Webmaster Tools. Current access check (28 Dec 2026 IST): both services opened to signed-out public landing pages; no authenticated property or metrics available. Do not create duplicate properties or infer traffic from search snapshots.
- [ ] Authorized access to the correct existing analytics property, preserving consent and no patient information.

## Submit once (after release)

1. [Google Search Console](https://search.google.com/search-console): choose existing domain property `rivaskinclinic.com` (or appropriate verified `https://www.rivaskinclinic.com/` URL-prefix property). Confirm property access before submitting. Submit `https://www.rivaskinclinic.com/sitemap.xml` and `https://www.rivaskinclinic.com/video-sitemap.xml`. Inspect the new hub, one watch page, one treatment guide. Check URL Inspection/Google-selected canonical, rendered player and video indexing status; log the submission and report results honestly. Do not delete old property or repeatedly request indexing of unchanged URLs.
2. [Bing Webmaster Tools](https://www.bing.com/webmasters): choose verified canonical site and submit `https://www.rivaskinclinic.com/sitemap.xml`, `https://www.rivaskinclinic.com/video-sitemap.xml`, and `https://www.rivaskinclinic.com/video-feed.xml` (mRSS). Check status and URL Inspection. If IndexNow is configured, notify new/updated canonical treatment/watch URLs only after approved release; no invented key or unconfigured submission.
3. Scan markup with [Google Rich Results Test](https://search.google.com/test/rich-results). Mark individual URL/crawl/validation outcomes; "submitted" is not "indexed".

## Baseline and weekly measurement

Use last 28 complete days vs previous 28 complete days, with an explicit date range, consistent site and filters. After migration, preserve the preceding data for both legacy and www; do not sum duplicated tracking or interpret a platform switch as traffic loss. For little or no data, keep missing cells as "not available", not zero.

| Source | Baseline/weekly fields |
|---|---|
| Search Console, Search type Web | non-branded procedure impressions, clicks, CTR, average position; top query and landing page; domain/host views where available |
| Search Console, Search type Video and Video indexing report | indexed video pages, non-indexed video pages/reasons; video impressions/clicks; compare watch vs treatment URLs |
| Bing Webmaster Tools | non-brand search clicks/impressions, indexing, sitemap/URL inspection; video-related visibility where available |
| Bing AI Performance (if available) | cited pages, grounding queries, citations; sample commercially relevant local questions vs instructional |
| Existing consent-aware analytics | organic sessions by hostname and landing path (/treatments/, /videos/), video engagement if configured, appointment/call/WhatsApp clicks and verified enquiries; clicks are not bookings |

Separate brand terms such as “Riva”, “Riva Skin Clinic”, “Dr Priyanka” from procedure-intent queries. Include city/local intent only where relevant; do not claim location-specific ranking without an observed source and location. Weekly reporting: meaningful changes, next page/topic, blockers and follow-up; no spammy submissions or repeated unchanged alerts.

Sources: [Google video indexing report](https://support.google.com/webmasters/answer/9495631), [Google video sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/video-sitemaps), [Bing video feeds](https://www.bing.com/webmasters/help/?topicid=350cfabf), [Bing URL Submission](https://www.bing.com/webmasters/help/URL-Submission-62f2860b).
