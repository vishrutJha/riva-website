import type { Metadata } from "next";
import TreatmentOverview from "../../../src/TreatmentOverview";
import { getCategoryMetadata } from "../../../src/treatmentSeo";
import { getTreatmentCategory } from "../../../src/treatmentData";
const category = getTreatmentCategory("aesthetic-dermatology")!;
export const metadata: Metadata = getCategoryMetadata(category) as Metadata;
export default function Page() { return <TreatmentOverview category={category} pageUrl="https://skintreatments.rivaskinclinic.com/treatments/aesthetic-dermatology" />; }
