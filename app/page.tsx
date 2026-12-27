import { SITE_ORIGIN } from "../src/siteOrigin.js";
import ClinicHome from "../src/ClinicHome";

export default function Home() {
  return <ClinicHome pageUrl={`${SITE_ORIGIN}/`} />;
}
