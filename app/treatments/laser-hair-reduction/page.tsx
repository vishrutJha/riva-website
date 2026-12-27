import { SITE_ORIGIN } from "../../../src/siteOrigin.js";
import type { Metadata } from "next";
import LaserHairReduction from "../../../src/LaserHairReduction";
import { getTreatment } from "../../../src/treatmentData";
import { getTreatmentContent } from "../../../src/treatmentContent";
import { getTreatmentMetadata } from "../../../src/treatmentSeo";
const treatment = getTreatment("laser-hair-reduction")!;
export const metadata: Metadata = getTreatmentMetadata(treatment) as Metadata;
export default function Page() {
  const profile = getTreatmentContent(treatment.slug);
  const related = profile.alternatives.map((slug:string)=>getTreatment(slug)).filter(Boolean);
  return <LaserHairReduction treatment={treatment} profile={profile} related={related} pageUrl={`${SITE_ORIGIN}/treatments/laser-hair-reduction`} />;
}
