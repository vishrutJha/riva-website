import { SITE_ORIGIN } from "../../src/siteOrigin.js";
import type { Metadata } from 'next';
import { primaryPageMetadata } from '../../src/pageMetadata.js';
import {localAreaSchema} from '../../src/localAreas.js';
import ContactPage from '../../src/ContactPage.jsx';
const origin = SITE_ORIGIN;
export const metadata: Metadata = primaryPageMetadata.contact as Metadata;
export default function Page() {
  const schema = {'@context':'https://schema.org','@type':'ContactPage','@id':`${origin}/contact#page`,url:`${origin}/contact`,name:'Contact Riva Skin, Hair and Aesthetics',dateModified:'2026-12-10',mainEntity:{'@type':'MedicalClinic',areaServed:localAreaSchema,name:'Riva Skin, Hair and Aesthetics',url:origin,telephone:'+917259218282',email:'info@riva.skin',address:{'@type':'PostalAddress',streetAddress:'Second Floor, #18, Hennur Main Road, HBR Layout 4th Block',addressLocality:'Bengaluru',addressRegion:'Karnataka',postalCode:'560043',addressCountry:'IN'}}};
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} /><ContactPage /></>;
}
