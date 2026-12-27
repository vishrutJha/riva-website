# Video registry, watch page and release contract

The registry is planned infrastructure; this document specifies the format and acceptance criteria, not a claim that video routes exist today. A review-only content record can be delivered before implementation. When implemented, keep one source of truth for the HTML, VideoObject, standard sitemap, video sitemap and Bing mRSS. Use real approved media already hosted on the canonical domain.

## Per-video record

| Field | Requirement |
|---|---|
| id / watchSlug / treatmentSlug | Stable, unique, descriptive, one canonical watch page and connected canonical treatment; no near-duplicate aliases. |
| title / description / transcript | Accurate question or educational title, substantive description, complete text alternative (silent captions included), sources and clinic-reviewed limitations. |
| contentPath / posterPath | Public same-host MP4 and unique representative thumbnail; exact filenames, no signed/temporary URLs. Store verified byte length and hashes in QA when practical. |
| durationSeconds / width / height | Actual probe values, duration ISO 8601 in schema; use 1080 square for web where suitable. |
| firstPublishedAt / modifiedAt | Actual first public release (with timezone where known); do not fabricate upload dates, infer clip history from today's job or update dates without substantive change. |
| review state | Explicit owner-approved publication; actual documented medical reviewer/date if available, otherwise cite evidence and retain truthful review wording. |
| source/CTA | Relevant verified clinical citations and canonical treatment link, clinic location and existing appointment CTA; no treatment claims beyond approved scope. |

For Google VideoObject supply required properties: name, thumbnailUrl, uploadDate. Recommended: description, duration, contentUrl (actual MP4 bytes), embedUrl only if a real embeddable player route exists, language where applicable. Unique title/thumbnail/description must match visible HTML and feeds. Do not invent interaction statistics, paid/free flags, review dates or key moments; only include properties with real supporting values. VideoObject belongs on the dedicated watch page; treatment guide can reference the same video without claiming a second exclusive watch URL.

## Watch page design

- Public self-canonical /videos/<slug> with the video as the primary content above the fold, visible without interaction, native user-controlled responsive video, playsInline, no autoplay; descriptive accessible caption, text transcript/summary and sources directly beneath. Use server-rendered HTML and native navigation. Do not block crawlers with JS-only wrappers or login walls.
- Clear title/description, unique representative high-quality thumbnail (stable, appropriate aspect ratio and dimensions), link back to treatment guide and real booking CTA. Treatment page remains a patient-information guide; cross-link naturally. /videos hub lists clickable watch pages and descriptive summaries; use sensible categories and lazy images, no auto-playing gallery.
- Existing approved explainer inventory as of 28 Dec 2026 IST; first five main/one legacy-only at audit; verify migration and dates against source/public before indexing:
  - acne-scar-treatment — subcision (16s), /acne-scars/subcision-explainer.mp4, /acne-scars/subcision-poster.png
  - laser-hair-reduction — how laser targets root (35s), /laser-hair-reduction/root-mechanism.mp4, /laser-hair-reduction/root-mechanism-poster.png
  - pigmentation-treatment — post-inflammatory pigmentation (20s), /pigmentation-treatment/pih-explainer.mp4, /pigmentation-treatment/pih-explainer-poster.png
  - melasma-treatment — treatment and maintenance (20s), /melasma-treatment/melasma-explainer.mp4, /melasma-treatment/melasma-explainer-poster.png
  - hair-fall-consultation — types and consultation (34s), /hair-fall-consultation/hair-loss-types.mp4, /hair-fall-consultation/hair-loss-types-poster.png
  - pattern-hair-loss-treatment — miniaturisation (34s), /pattern-hair-loss-treatment/follicle-miniaturisation.mp4, /pattern-hair-loss-treatment/follicle-miniaturisation-poster.png

## Gate checklist

1. Inspect actual scope, existing anchors and canonical slug. Check unapproved content never enters main.
2. Run `node --test tests/*.test.mjs` and the repository production build. Add tests for registry uniqueness, valid media, canonical self-links, metadata parity and no duplicate titles or feeds.
3. Inspect built SSR HTML for exactly one canonical and appropriate schema, headings, working player/CTA, sources and correct links; compare neighboring pages and all legacy aliases. Test mobile widths, touch and reduced motion for interactive changes.
4. Verify actual assets (media decode and MIME, thumbnail dimensions/hashes, no auth/CAPTCHA). Ensure standard/video sitemap and mRSS contain valid absolute canonical URLs, correct XML namespace/escaping, no aliases/stale/draft routes. Preserve consent and form privacy.
5. After explicitly approved push, verify remote fast-forward commit and public site response, exact media bytes, sitemap/metadata and old redirects. Record any discrepancy; no auto-publish on routine runs. For external submissions use only configured authorized webmaster tools.
6. Monitor meaningful indexing/traffic/citation changes weekly. Neither correct structured data nor successful submission guarantees indexing or a ranking.
