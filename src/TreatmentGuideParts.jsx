import Link from 'next/link';
import { TREATMENT_UPDATED } from './treatmentContent/index.js';

export const CONTENT_UPDATED = TREATMENT_UPDATED;

export function TreatmentProvenance() {
  return <div className="treatment-provenance"><p>Patient information published by Riva Skin, Hair and Aesthetics · Updated <time dateTime={CONTENT_UPDATED}>{new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(CONTENT_UPDATED))}</time></p><p>Prepared with AI-assisted research. Clinical references are listed with each treatment guide. This guide supports an informed consultation; diagnosis and suitability require clinical assessment. <Link href="/dermatologist-in-bangalore">Meet Dr Priyanka K</Link>.</p></div>;
}

export function TreatmentLocalCare({treatment}) {
  return <section className="treatment-detail-section treatment-local-care" id="clinic-and-cost"><div className="site-chrome-shell treatment-detail-split"><div><p className="riva-eyebrow">Consultation in Hennur, Bengaluru</p><h2>Plan your visit and your treatment budget.</h2></div><div><h3>What affects the cost?</h3><p>The cost of {treatment.label.toLowerCase()} depends on the diagnosis, treatment area, product or device, clinician time, investigations and number of visits. Ask which parts of the proposed plan are essential, which are optional and what follow-up includes. An individual estimate is confirmed after assessment.</p><h3>Looking for care near HBR Layout, Kalyan Nagar or Thanisandra?</h3><p>Riva is located on Hennur Main Road in Bengaluru (Bangalore), Karnataka 560043. Consultations take place at the Hennur clinic. If you are considering {treatment.label.toLowerCase()} near HBR Layout, Kalyan Nagar or Thanisandra, your consultation takes place at this Hennur clinic. Visitors from Kammanahalli can also use the same clinic pin. Check directions from your starting point and confirm an appointment before travelling. Sunday is closed.</p><Link className="riva-button riva-button-secondary" href="/visit#nearby-areas">Clinic address, nearby areas and directions</Link></div></div></section>;
}

export function TreatmentReferences({profile}) {
  if (!profile?.sources?.length) return null;
  return <section className="treatment-references" id="evidence-sources"><div className="site-chrome-shell"><h2>Sources and further reading</h2><p>References describe general evidence and safety. A linked product, device or procedure is not a confirmation of availability or suitability at Riva.</p><ul>{profile.sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>)}</ul><TreatmentProvenance /></div></section>;
}

export function RelatedTreatmentLinks({related}) {
  return <section className="treatment-detail-section treatment-detail-related"><div className="site-chrome-shell"><div className="treatment-detail-heading"><p className="riva-eyebrow">Related care and further questions</p><h2>Explore the connected treatment guides.</h2></div><div className="treatment-detail-related-grid">{related.map(t=><article key={t.href}><h3>{t.label}</h3><p>{t.description}</p><Link href={t.href}>Read the {t.label.toLowerCase()} guide</Link></article>)}</div></div></section>;
}

// Adds practical context to the existing specialist guides, preserving their detailed explanations.
export function SpecialistTreatmentContext({treatment,profile,related=[]}) {
  if (!profile) return null;
  return <><section className="treatment-detail-section treatment-practical-context" id="planning-questions"><div className="site-chrome-shell treatment-detail-split"><div><p className="riva-eyebrow">Planning questions</p><h2>What to clarify at your consultation.</h2></div><div className="treatment-detail-faq-list">{profile.faqs.map(f=><details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div></div></section><TreatmentLocalCare treatment={treatment}/><RelatedTreatmentLinks related={related}/><TreatmentReferences profile={profile}/></>;
}
