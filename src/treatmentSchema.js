import { SITE_ORIGIN } from "./siteOrigin.js";
import {TREATMENT_UPDATED} from './treatmentContent/index.js';
export function treatmentEvidence(profile) {
  if (!profile) return {};
  return {
    dateModified: profile.updatedAt || TREATMENT_UPDATED,
    author: { '@type':'Organization', name:'Riva Skin, Hair and Aesthetics', url:`${SITE_ORIGIN}/` },
    citation: profile.sources.map(s=>({'@type':'CreativeWork',name:s.label,url:s.url})),
  };
}
