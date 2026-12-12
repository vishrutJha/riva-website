import { getAllTreatments } from './treatmentData.js';

export const searchLocations = ['bangalore', 'bengaluru', 'hennur', 'hennur-road', 'kalyan-nagar', 'hbr-layout', 'kammanahalli', 'thanisandra', 'thanisandra-main-road', 'thannisandra'];
// These are alternate entry URLs, not additional clinics or duplicate location pages.
export const keywordAliases = {
  "tattoo-removal":"laser-tattoo-removal",
  "q-switch-tattoo-removal":"laser-tattoo-removal",
  "co2-laser":"fractional-co2-laser-resurfacing",
  "hydra-facial":"hydrofacial",
  "hydrafacial":"hydrofacial",
  "hydrodermabrasion":"hydrofacial",
  'pimple-treatment': 'acne-treatment',
  'pimples-treatment': 'acne-treatment',
  'acne-scar-removal': 'acne-scar-treatment',
  'acne-scars-treatment': 'acne-scar-treatment',
  'acne-scars-removal': 'acne-scar-treatment',
  'dark-spot-treatment': 'pigmentation-treatment',
  'hyperpigmentation-treatment': 'pigmentation-treatment',
  'pigmentation-removal': 'pigmentation-treatment',
  'hair-fall-treatment': 'hair-fall-consultation',
  'hairfall-treatment': 'hair-fall-consultation',
  'hair-loss-treatment': 'hair-fall-consultation',
  'hairloss-treatment': 'hair-fall-consultation',
  'prp-treatment-for-hair': 'prp-hair-treatment',
  'gfc-treatment-for-hair': 'gfc-hair-treatment',
  'laser-hair-removal': 'laser-hair-reduction',
  'laser-beard-shaping-treatment': 'laser-beard-shaping',
  'rf-microneedling': 'mnrf',
  'radiofrequency-microneedling': 'mnrf',
  'mnrf-treatment': 'mnrf',
  'fractional-co2-laser-treatment': 'acne-scar-resurfacing',
  'botox-treatment': 'wrinkle-relaxers',
  'anti-wrinkle-treatment': 'wrinkle-relaxers',
  'lip-fillers': 'dermal-fillers',
  'profhilo-treatment': 'skin-boosters-and-profhilo',
  'microneedling-treatment': 'microneedling-with-dermapen',
  'dermapen-treatment': 'microneedling-with-dermapen',
  'stretch-marks-treatment': 'stretch-mark-reduction',
  'skin-tag-removal': 'wart-corn-skin-tag-and-mole-removal',
  'mole-removal': 'wart-corn-skin-tag-and-mole-removal',
  'wart-removal': 'wart-corn-skin-tag-and-mole-removal',
  'microblading-treatment': 'microblading',
  'sculptra-treatment': 'sculptra-collagen-biostimulation',
};

const destinations = new Map(getAllTreatments().map(t => [t.slug, t.href]));
destinations.set('sculptra', '/treatments/sculptra');
for (const [alias, slug] of Object.entries(keywordAliases)) destinations.set(alias, destinations.get(slug));
for (const category of ['clinical-dermatology','hair-scalp','lasers-devices','aesthetic-dermatology','cosmetic-enhancement']) destinations.set(category, `/treatments/${category}`);
destinations.set('skin-treatments', '/treatments');
destinations.set('dermatology-treatments', '/treatments/clinical-dermatology');

export function resolveTreatmentAlias(pathname) {
  const clean = pathname.replace(/\/+$/, '').toLowerCase();
  const match = clean.match(/^\/(?:treatments\/)?([a-z0-9-]+)$/);
  if (!match) return null;
  let key = match[1];
  for (const location of searchLocations) {
    const suffix = `-in-${location}`;
    if (key.endsWith(suffix)) { key = key.slice(0, -suffix.length); break; }
  }
  const destination = destinations.get(key);
  if (!destination || destination === pathname) return null;
  return destination;
}

export function getTreatmentAliasResponse(request) {
  if (!['GET','HEAD'].includes(request.method)) return null;
  const url = new URL(request.url);
  const alias = resolveTreatmentAlias(url.pathname);
  if (!alias) return null;
  const destination = new URL(alias, url.origin);
  destination.search = url.search;
  return new Response(null, {status:301,headers:{Location:destination.href,'Cache-Control':'public, max-age=86400'}});
}
