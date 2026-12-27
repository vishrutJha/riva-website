import { SITE_ORIGIN } from "../../src/siteOrigin.js";
import type { Metadata } from "next";
import { primaryPageMetadata } from "../../src/pageMetadata.js";
import DoctorProfile from "../../src/DoctorProfile";

export const metadata: Metadata = primaryPageMetadata.doctor as Metadata;

export default function DermatologistProfilePage() {
  return <DoctorProfile pageUrl={`${SITE_ORIGIN}/dermatologist-in-bangalore`} />;
}
