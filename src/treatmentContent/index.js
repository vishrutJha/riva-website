import { clinicalA } from './clinical-a.js';
import { clinicalB } from './clinical-b.js';
import { hairContent } from './hair.js';
import { laserContent } from './lasers.js';
import { aestheticContent } from './aesthetics.js';

export const TREATMENT_UPDATED = '2026-12-10';
export const treatmentContent = { ...clinicalA, ...clinicalB, ...hairContent, ...laserContent, ...aestheticContent };
export const getTreatmentContent = (slug) => treatmentContent[slug];
