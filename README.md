# Riva Skin, Hair and Aesthetic Clinic

Primary clinic landing page and treatment-information website for Riva Skin, Hair and Aesthetic Clinic, led by Dr Priyanka K in Hennur, Bengaluru. Built with React, Vinext and Vite, and published through ChatGPT Sites as a Cloudflare Worker.

Production: https://skintreatments.rivaskinclinic.com

## Site contents

- Clinic overview, dermatologist profile and consultation process.
- Responsive featured-treatment carousel with anonymous skin-detail imagery and Riva branding.
- Forty-eight treatment guides across clinical dermatology, hair and scalp, lasers and devices, aesthetic dermatology and cosmetic enhancement.
- Selected Google reviews supplied by the clinic, with original links and expandable text. The selection is static and does not automatically fetch new reviews.
- Appointment links, phone, WhatsApp, Instagram, email, clinic address, opening hours and directions.
- Contact enquiry form backed by a server-side email endpoint.

The landing page represents the whole clinic. Sculptra is an individual treatment guide within the wider catalogue.

## Local development

```bash
npm run install:ci
npm run dev
```

Use the package-manager and runtime versions declared in `package.json`. The environment wrapper in `scripts/sites-env.sh` supplies the project's build configuration.

## Validation and production build

```bash
npm test
npm run build
npm run validate:artifact
```

The build performs bounded Vinext compilation and validates the Worker entry point and hosting manifest. Run `npm run lint` when lint validation is needed.

## Content and UI

- `src/ClinicHome.jsx`: clinic landing page, contact actions and landing JSON-LD.
- `src/FeaturedTreatments.jsx`: treatment carousel, responsive WebP sources and accessible playback controls.
- `src/ConsultationChecklist.jsx`: one-time checklist animation with reduced-motion support.
- `src/ReviewFeed.jsx` and `src/selectedReviews.json`: clinic-supplied review carousel and review selection.
- `src/treatmentData.js`: treatment catalogue and category routes.
- `src/treatmentContent/`: patient guides, suitability, limitations, risks, FAQs and references.
- `src/SiteChrome.jsx`: shared navigation, clinic branding, footer and contact links.
- `src/clinic.css` and `src/refinements.css`: responsive presentation.

## SEO, social sharing and agent discovery

Page titles, descriptions, canonical URLs, Open Graph and Twitter cards are defined in `src/pageMetadata.js` and treatment-specific metadata modules. The primary social card is `public/og-riva-clinic-consultation.jpg` at 1200 × 630 pixels, featuring the Riva mark and skin imagery. Use a new asset filename when replacing it to avoid stale preview caches.

The landing page emits linked MedicalClinic/LocalBusiness, Physician, WebPage, WebSite and OfferCatalog entities. Treatment pages add relevant medical, FAQ and breadcrumb information. Keep structured data consistent with visible content; the selected reviews do not imply an aggregate clinic rating.

- `app/robots.ts`: crawler rules and sitemap location.
- `src/sitemapData.js`: canonical URL inventory and substantive update dates.
- `app/llms.txt/route.ts`: source-linked clinic and treatment index.
- `src/treatmentAliases.js`: permanent redirects from location and keyword aliases.

The site serves one Hennur clinic. References to HBR Layout, Kalyan Nagar and Thanisandra describe nearby service areas, not additional branches. Technical accessibility and structured content support discovery without guaranteeing indexing, rankings or AI citations.

## Enquiries and deployment

Keep email-provider credentials in server-side runtime secrets. The enquiry endpoint validates input and applies request limits; do not commit credentials or patient data. Review the `server/` and `worker/` implementations before changing mail delivery.

The tracked `.openai/hosting.json` binds this source to its existing Sites project. Production is a Worker build at `dist/server/index.js`; generated build output and local runtime state stay outside source control. Preserve the project ID and runtime configuration when deploying updates.

## Medical content maintenance

Update treatment claims from appropriate primary sources and local device or product information. Discuss suitability, expected response, limitations and risks without guaranteed outcomes. Add a named clinical reviewer or review date only after an actual documented review. Maintain accurate clinic contact details, hours, service availability and canonical URLs across the visible pages and structured data.
