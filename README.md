# Sculptra treatment page

Production-focused React site built with Vinext's Vite runtime for Riva Skin & Hair Aesthetic Clinic.

## Run locally

```bash
npm run install:ci
npm run dev
```

Production checks:

```bash
npm run check
npm run build
npm run validate:artifact
```

## Page architecture

- Answer-first hero with a clear clinical positioning and consultation CTA
- Concise definition and FDA-approved indication summary
- Treatment journey and realistic results timeline
- Sculptra versus hyaluronic acid filler comparison
- Prominent contraindications, common effects and serious-risk disclosure
- Candidate framing and ten intent-led FAQs
- Primary evidence links and provenance date
- Consultation form that transfers only minimal details to WhatsApp

## SEO and LLM implementation

- Primary title, description, canonical, social metadata and robots directives are rendered server-side.
- Open Graph, Twitter Card, canonical and robots directives are included.
- `MedicalWebPage`, `MedicalProcedure`, `MedicalClinic`, `FAQPage` and `BreadcrumbList` JSON-LD are emitted as one `@graph`.
- The content uses semantic headings, answer-first passages, explicit units and named primary sources.
- `public/llms.txt` provides a compact, source-linked factual summary for compatible agents and crawlers.
- Host-aware `robots.txt` and `sitemap.xml` routes, a web manifest and a custom 404 page are included.
- FAQ schema improves machine readability, but Google currently limits FAQ rich-result eligibility and does not guarantee display.

## Before attaching a custom production domain

1. If this page is integrated below a subpath, update the canonical path in `app/layout.tsx`, the breadcrumb URLs and the sitemap route.
2. Update organisation data with the clinic's verified postal address, opening hours and same-as profile URLs; do not add unverified local-business data.
3. Replace the generated social card only if approved brand imagery is available. Keep it at 1200 × 630 pixels.
4. Add the page to the site's global navigation, HTML sitemap and relevant treatment-category pages.

## Lead and analytics integration

- The current form opens WhatsApp with name, phone and a non-sensitive treatment goal. It intentionally avoids collecting medical details.
- For a CRM integration, post the form to a first-party endpoint, validate and rate-limit server-side, retain consent evidence, and avoid sending health data to generic analytics.
- Recommended events: `sculptra_cta_view`, `sculptra_cta_click`, `sculptra_whatsapp_open`, `sculptra_phone_click`, `sculptra_faq_expand` and `sculptra_source_click`.
- Load analytics and advertising tags through consent management where applicable. Do not send selected concerns, phone numbers or free-text medical data as event properties.

## Medical content governance

- Source treatment claims from the current local label and the market where the clinic operates.
- Keep "US FDA approved" separate from claims about Indian approval, availability or clinical indication.
- Re-check official labeling, contraindications and safety text at least every six months and whenever the manufacturer changes its Instructions for Use.
- Add a named clinician reviewer and valid review date only after an actual documented medical review.
- Do not add price, "best clinic", guaranteed-result, pain-free or no-downtime claims without verifiable support.
