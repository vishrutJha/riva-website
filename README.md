# Riva Skin, Hair and Aesthetic Clinic

Primary clinic landing page and treatment-information website for Riva Skin, Hair and Aesthetic Clinic, led by Dr Priyanka K in Hennur, Bengaluru. Built with React, Vinext and Vite, and served by the GitHub-connected Cloudflare Worker on the main clinic domain. The legacy ChatGPT Sites deployment is a separate host used for previous releases.

Production (canonical): https://www.rivaskinclinic.com

Legacy entry points: https://rivaskinclinic.com and https://skintreatments.rivaskinclinic.com (redirect to the corresponding canonical page; confirm the edge configuration before changing domains). GitHub main is production-connected; prepare unapproved work on a branch or local checkout. See [agent instructions](AGENTS.md) and [search, video and AI discovery](docs/discovery/README.md).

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
- `src/FeaturedTreatments.jsx`: treatment carousel, responsive WebP sources and user-controlled swipe/arrow navigation.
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

## Deploy directly to your Cloudflare account

This is a **Cloudflare Workers** application with server rendering and API routes. Do not deploy only `dist/client` to Pages: that omits the contact endpoint and server-rendered routes. These steps use this repository's pinned Vinext and Wrangler versions; no framework migration or dependency upgrade is required.

### 1. Clone and install

Use Node.js 22.13 or newer and the pnpm version declared in `package.json`. The build scripts require Bash and GNU `timeout`; on Windows use WSL, and on macOS install GNU coreutils and expose its `timeout` command on PATH.

```bash
git clone https://github.com/vishrutJha/riva-website.git
cd riva-website
corepack enable
pnpm install --frozen-lockfile
```

### 2. Sign in and prepare the deployment config

Run Wrangler directly from your normal shell, rather than through `scripts/sites-env.sh`, which uses a separate local HOME directory for builds.

```bash
pnpm exec wrangler login
pnpm exec wrangler whoami
cp wrangler.direct.example.jsonc wrangler.direct.jsonc
```

Edit the ignored `wrangler.direct.jsonc`:

- Choose a unique Worker `name`, such as `riva-clinic`.
- Add your Cloudflare `account_id` if your login has multiple accounts.
- Keep `main`, `assets.directory`, the `ASSETS` binding, module rules and `no_bundle` as supplied. They target the existing compiled output.
- Keep the compatibility date aligned with the generated `dist/server/wrangler.json` when upgrading dependencies.

The example needs no D1, R2 or KV resources for the current application. The current pages serve prepared image files directly. If future code uses the `/_vinext/image` optimizer, add an Images binding named `IMAGES` and enable the corresponding Cloudflare service before using that endpoint.

Keep `.openai/hosting.json` intact for continued Sites editing. The direct Wrangler config is separate and does not deploy to the Sites-managed account.

### 3. Build and check the upload

```bash
pnpm test
pnpm run build
pnpm exec wrangler deploy --config wrangler.direct.jsonc --dry-run
```

The build creates `dist/server/index.js`, its supporting JavaScript modules and `dist/client` assets. Rebuild before each production deploy. The dry run validates the upload without creating or updating a Worker.

### 4. Deploy the Worker and configure email

```bash
pnpm exec wrangler deploy --config wrangler.direct.jsonc
pnpm exec wrangler secret put RESEND_API_KEY --config wrangler.direct.jsonc
pnpm exec wrangler secret put RESEND_FROM --config wrangler.direct.jsonc
```

Enter the Resend API key and verified sender at the prompts; do not add them to Git or frontend environment variables. Use a sender on the domain verified in Resend. The receiving inbox remains `info@riva.skin`. Configure **both** values before accepting enquiries. GitHub Actions secrets and Sites runtime secrets are not copied into your Cloudflare account automatically. Read `server/README.md` for provider behavior and delivery checks.

Use the returned `workers.dev` URL to check the deployment before moving a domain (do not redirect arbitrary preview hosts). Canonical metadata still points to the production domain by design. Do not submit real patient data during testing.

### 5. Attach the production domain

In Cloudflare, open **Workers & Pages → your Worker → Settings → Domains & Routes → Add → Custom Domain**. The domain must be in an active zone you control. Check the existing Sites domain binding and DNS records before cutover; an existing CNAME can prevent attaching a Custom Domain.

To manage the binding in config instead, add this to `wrangler.direct.jsonc` only when ready to cut over:

```json
"routes": [
  { "pattern": "www.rivaskinclinic.com", "custom_domain": true }
]
```

Then rerun the deploy command. Keep www.rivaskinclinic.com as the canonical origin in src/siteOrigin.js. Preserve paths and query strings from legacy hosts. If a future hostname migration is explicitly approved, update the single origin, metadata/feeds and redirects together, and verify old URLs before cutting over.

### 6. Verify and maintain

- Check the homepage, a treatment guide, `/contact`, `/robots.txt`, `/sitemap.xml`, `/llms.txt` and the Open Graph image.
- Check an existing location alias redirects to its canonical treatment page.
- Confirm phone, WhatsApp, Instagram, email and booking links work.
- Submit a clearly labelled test enquiry and confirm delivery to `info@riva.skin` and the reply-to address. Provider acceptance alone does not prove receipt.
- Inspect runtime errors with `pnpm exec wrangler tail --config wrangler.direct.jsonc`. Do not log enquiry contents or secrets.
- For rollback, use Cloudflare's deployment history or check out the previous source commit, rebuild and redeploy.

For GitHub-connected Workers Builds, use repository root `/`, build command `pnpm install --frozen-lockfile && pnpm run build`, and deploy command `pnpm exec wrangler deploy --config wrangler.direct.jsonc`. Because the account config is ignored, create it from the example in the build command and supply the chosen Worker name/account settings through your CI setup, or commit a reviewed, non-secret production config. Keep mail secrets on the Worker and deployment credentials in CI secrets. Enable automatic deployment only after the manual deployment and domain checks pass.

Official references: [Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/), [Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/), [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).

## Video discovery and webmaster setup

The video registry is `src/videoRegistry.js`. After approval, add one actual video entry (unique watch and treatment slug, stable local MP4/poster, actual dimensions, duration and bytes, publication date, title, description, accessible written explanation and citations), plus a contextually placed link from the corresponding treatment guide. The watch routes, `VideoObject`, internal search and XML/feed outputs derive from this registry; no manual duplicate page metadata is needed. See [video release contract](docs/discovery/03-video-and-release.md).

- Video library: [https://www.rivaskinclinic.com/videos](https://www.rivaskinclinic.com/videos)
- Standard sitemap: `/sitemap.xml`; video sitemap: `/video-sitemap.xml`; Bing media RSS: `/video-feed.xml`.
- After approved publication, submit canonical sitemaps in authorized Google Search Console and Bing Webmaster Tools, and verify the media routes. See [webmaster checklist](docs/discovery/04-webmaster-baseline.md). Indexing and ranking are not guaranteed. Keep pending submissions and unavailable access explicit.

## Medical content maintenance

Update treatment claims from appropriate primary sources and local device or product information. Discuss suitability, expected response, limitations and risks without guaranteed outcomes. Add a named clinical reviewer or review date only after an actual documented review. Maintain accurate clinic contact details, hours, service availability and canonical URLs across the visible pages and structured data.
