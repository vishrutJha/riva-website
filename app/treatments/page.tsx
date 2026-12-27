import { SITE_ORIGIN } from "../../src/siteOrigin.js";
import type { Metadata } from "next";
import TreatmentOverview from "../../src/TreatmentOverview";
import { getCategoryMetadata } from "../../src/treatmentSeo";
export const metadata: Metadata = getCategoryMetadata(undefined) as Metadata;
export default function Page() { return <TreatmentOverview pageUrl={`${SITE_ORIGIN}/treatments`} />; }
