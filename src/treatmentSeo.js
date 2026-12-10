import { TREATMENT_UPDATED } from './treatmentContent/index.js';
import { createPageMetadata } from './pageMetadata.js';
import { localAreas, localAreaKeywords } from './localAreas.js';
export { localAreas } from './localAreas.js';
import { treatmentSearchCopy } from './treatmentSearchCopy.js';

export const SITE_ORIGIN = 'https://skintreatments.rivaskinclinic.com';

export function getTreatmentMetadata(treatment) {
  const [name, summary] = treatmentSearchCopy[treatment.slug] || [treatment.label, treatment.description];
  const title = `${name} in Hennur, Bangalore | Riva`;
  const description = `${summary} Riva, Hennur, Bangalore.`;
  const metadata = createPageMetadata({title, description, path:treatment.href, type:'article', imageAlt:`${name}: Riva Skin Clinic patient guide`,
    keywords:[name, `${name} Bangalore`, ...localAreaKeywords(name), `${name} cost`, `${name} sessions`, `${name} side effects`]});
  metadata.openGraph.modifiedTime = `${TREATMENT_UPDATED}T00:00:00+05:30`;
  return metadata;
}

export function getTreatmentFaqs(treatment, profile) {
  return [
    ...(profile?.faqs || []),
    {question:`What affects the cost of ${treatment.label.toLowerCase()} at Riva?`, answer:'Cost depends on the diagnosis, area treated, product or device selected, clinician time, number of visits and any investigations. Riva confirms an individual estimate after assessment; optional procedures and follow-up should be discussed before committing to a course.'},
    {question:`Where can I consult Riva about ${treatment.label.toLowerCase()} from Hennur, HBR Layout, Kalyan Nagar or Thanisandra?`, answer:'Riva Skin, Hair and Aesthetics is on Hennur Main Road in Bengaluru, Karnataka 560043. Consultations take place at the Hennur clinic. If you are travelling from HBR Layout, Kalyan Nagar, Thanisandra or Kammanahalli, use the clinic map and confirm an appointment before travelling. Sunday is closed.'},
  ];
}

export function getCategoryMetadata(category) {
  const name = category?.title || 'Skin, Hair & Aesthetic Treatments';
  const canonical = category ? `/treatments/${category.slug}` : '/treatments';
  const title = `${name} in Hennur, Bangalore | Riva`;
  const descriptions = {
    'clinical-dermatology': 'Acne, pigmentation, eczema, psoriasis and skin-growth care with Dr Priyanka at Riva in Hennur, Bangalore. Explore diagnosis, treatment options and follow-up.',
    'hair-scalp': 'Explore hair fall, alopecia and scalp care with Dr Priyanka at Riva in Hennur, Bangalore: medical options, PRP, GFC, treatment evidence and realistic outcomes.',
    'lasers-devices': 'Compare laser hair reduction, scar resurfacing, MNRF and pigment treatments at Dr Priyanka’s Riva clinic in Hennur, Bangalore: suitability, recovery and risks.',
    'aesthetic-dermatology': 'Explore Sculptra, fillers, wrinkle relaxers, peels and skin-quality treatments with Dr Priyanka at Riva in Hennur, Bangalore. Compare benefits, recovery and risks.',
    'cosmetic-enhancement': 'Microblading, micropigmentation and BB Glow guides from Riva in Hennur, Bangalore. Explore suitability, pigment choices, healing, evidence and safety.',
  };
  const description = descriptions[category?.slug] || 'Explore 45 skin, hair, laser and aesthetic treatment guides from Dr Priyanka’s Riva clinic in Hennur, Bangalore: suitability, sessions, recovery and risks.';
  return createPageMetadata({title,description,path:canonical,keywords:[name,...localAreaKeywords(name),`${name} Bangalore`,'Riva Skin Clinic','Dr Priyanka Karagaiah']});
}
