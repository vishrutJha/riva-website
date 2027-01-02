import { getAllTreatments, treatmentCategories } from './treatmentData.js';
import { TREATMENT_UPDATED, getTreatmentContent } from './treatmentContent/index.js';

import { SITE_ORIGIN } from './siteOrigin.js';
import { VIDEO_HUB_PATH, VIDEO_LIBRARY_UPDATED, videoRegistry, videoPath } from './videoRegistry.js';
export { SITE_ORIGIN };
export const SITEMAP_URL = `${SITE_ORIGIN}/sitemap.xml`;

// Dates describe substantive page updates, never the time a crawler requests XML.
const clinicPages = [
  ['/', '2026-12-13'],
  ['/dermatologist-in-bangalore', '2026-11-21'],
  ['/visit', '2026-12-10'],
  ['/contact', '2026-12-10'],
  ['/privacy-policy', '2027-01-02'],
];

export function getSitemapEntries() {
  const pages = [
    ...clinicPages,
    [VIDEO_HUB_PATH, VIDEO_LIBRARY_UPDATED],
    ...videoRegistry.map(video => [videoPath(video), video.watchModifiedAt]),
    ['/treatments', TREATMENT_UPDATED],
    ...treatmentCategories.map(category => [`/treatments/${category.slug}`, TREATMENT_UPDATED]),
    ...getAllTreatments().map(treatment => [treatment.href, getTreatmentContent(treatment.slug)?.updatedAt || TREATMENT_UPDATED]),
  ];
  // Location and keyword aliases redirect to these canonical pages and stay out.
  return [...new Map(pages.map(([path, lastModified]) => [path, {
    url: new URL(path, SITE_ORIGIN).href,
    lastModified,
  }])).values()];
}
