import { getTreatment, treatmentCategories } from "./treatmentData.js";
import { videoRegistry, videoPath } from "./videoRegistry.js";

// Reuse real canonical routes and the treatment catalogue, never hard-code a parallel catalogue.
const labels = {
  "clinical-dermatology": "Skin concerns",
  "hair-scalp": "Hair & scalp",
  "lasers-devices": "Lasers & devices",
  "aesthetic-dermatology": "Aesthetics",
  "cosmetic-enhancement": "Cosmetic enhancement",
};
export const treatmentNavigationGroups = treatmentCategories.map(category => ({
  slug: category.slug,
  title: labels[category.slug] || category.title,
  href: `/treatments/${category.slug}`,
  description: category.summary,
  links: category.treatments.map(treatment => ({ label: treatment.label, href: treatment.href })),
}));
export const clinicNavigationLinks = [
  { label: "Clinic home", href: "/" },
  { label: "Dr Priyanka", href: "/dermatologist-in-bangalore" },
  { label: "Visit the clinic", href: "/visit" },
  { label: "Contact us", href: "/contact" },
];
export const videoHubLink = { label: "Treatment videos", href: "/videos" };
export const recentVideoLinks = [...videoRegistry]
  .sort((a, b) => b.firstPublishedAt.localeCompare(a.firstPublishedAt))
  .slice(0, 5)
  .map(video => ({ label: video.title, href: videoPath(video) }));
export const popularTreatmentLinks = [
  ["acne-treatment", "Acne"],
  ["acne-scar-treatment", "Acne scars"],
  ["pigmentation-treatment", "Pigmentation"],
  ["hair-fall-consultation", "Hair fall & thinning"],
  ["laser-hair-reduction", "Laser hair reduction"],
  ["eczema-treatment", "Eczema"],
].map(([slug, label]) => ({ label, href: getTreatment(slug).href }));

export const footerNavigationGroups = [
  { id: "treatment-categories", title: "Treatment categories", links: [
    ...treatmentNavigationGroups.map(({ title, href }) => ({ label: title, href })),
    { label: "All treatments", href: "/treatments" },
  ] },
  { id: "common-concerns", title: "Common concerns", links: popularTreatmentLinks },
  { id: "patient-education", title: "Patient education", links: recentVideoLinks },
  { id: "about-riva", title: "About Riva", links: clinicNavigationLinks },
];
