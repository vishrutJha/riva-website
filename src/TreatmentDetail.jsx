"use client";

import { useState } from "react";
import Link from "next/link";
import { FloatingWhatsApp, APPOINTMENT_URL, ConsultIcon, SiteFooter, SiteHeader, WHATSAPP_URL } from "./SiteChrome.jsx";
import { localAreaSchema } from "./localAreas.js";
import { TREATMENT_UPDATED } from "./treatmentContent/index.js";
import { PigmentationMechanism, PigmentationCarePlan } from "./PigmentationGuideParts.jsx";
import { MelasmaMaintenanceExplainer, MelasmaMaintenanceReview } from "./MelasmaGuideParts.jsx";
import { HairFallConsultationExplainer, HairFallConsultationPlan, HairFallRivaApproach, HairFallSymptomsAndCauses, HairFallCarePointers } from "./HairFallGuideParts.jsx";
import { PatternHairLossExplainer, PatternHairLossReview } from "./PatternHairLossGuideParts.jsx";
import { FractionalCo2Explainer, FractionalCo2HealingAndPigment } from "./FractionalCo2GuideParts.jsx";
import { TreatmentLocalCare, TreatmentReferences, RelatedTreatmentLinks } from "./TreatmentGuideParts.jsx";

export function TreatmentSchema({ treatment, pageUrl, faqs, profile }) {
  const origin = new URL("/", pageUrl).href.replace(/\/$/, "");
  const displayName = treatment.slug === "hair-fall-consultation" ? "Hair fall & hair loss treatment" : treatment.slug === "mnrf" ? "MNRF / RF microneedling treatment" : treatment.label;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${pageUrl}#webpage`,
        name: `${displayName} in Hennur, Bangalore | Riva Skin Clinic`,
        url: pageUrl,
        description: profile?.summary || treatment.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${origin}/#website` },
        about: { "@id": `${pageUrl}#treatment` },
        mainEntity: { "@id": `${pageUrl}#treatment` },
        dateModified: profile ? (profile.updatedAt || TREATMENT_UPDATED) : undefined,
        author: { "@id": `${origin}/#clinic` },
        citation: profile?.sources?.map(source => ({ "@type": "CreativeWork", name: source.label, url: source.url })),
        publisher: { "@id": `${origin}/#clinic` },
      },
      {
        "@type": ["MedicalTherapy", "Service"],
        "@id": `${pageUrl}#treatment`,
        name: displayName,
        description: profile?.summary || treatment.description,
        category: treatment.categoryTitle,
        areaServed: [{ "@type": "City", name: "Bengaluru" }, ...localAreaSchema],
        provider: { "@id": `${origin}/#clinic` },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceLocation: { "@id": `${origin}/#clinic` },
        },
      },
      {
        "@type": ["MedicalClinic", "LocalBusiness"],
        "@id": `${origin}/#clinic`,
        name: "Riva Skin, Hair and Aesthetics",
        url: origin,
        telephone: "+917259218282",
        email: "info@riva.skin",
        medicalSpecialty: "Dermatology",
        areaServed: localAreaSchema,
        image: `${origin}/riva-skin.webp`,
        sameAs: ["https://www.instagram.com/m/riva.skin"],
        hasMap: "https://www.google.com/maps/search/?api=1&query=13.031171%2C77.6353213",
        geo: { "@type": "GeoCoordinates", latitude: 13.031171, longitude: 77.6353213 },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Second Floor, #18, Hennur Main Road, Lakshmi Ramaiah Layout",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          postalCode: "560043",
          addressCountry: "IN",
        },
      },
      {
        "@type": "Physician",
        "@id": `${origin}/dermatologist-in-bangalore#physician`,
        name: "Dr Priyanka K",
        url: `${origin}/dermatologist-in-bangalore`,
        medicalSpecialty: "Dermatology",
        worksFor: { "@id": `${origin}/#clinic` },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
          { "@type": "ListItem", position: 2, name: "Treatments", item: `${origin}/treatments` },
          { "@type": "ListItem", position: 3, name: treatment.categoryTitle, item: `${origin}/treatments/${treatment.categorySlug}` },
          { "@type": "ListItem", position: 4, name: treatment.label, item: pageUrl },
        ],
      },
    ],
  };
  return <script type="application/ld+json">{JSON.stringify(schema).replace(/</g, "\\u003c")}</script>;
}

export default function TreatmentDetail({treatment,pageUrl,profile,faqs,related}) {
  const [menuOpen,setMenuOpen] = useState(false);
  const isPigmentation = treatment.slug === "pigmentation-treatment";
  const isMelasma = treatment.slug === "melasma-treatment";
  const isHairFall = treatment.slug === "hair-fall-consultation";
  const isPatternHairLoss = treatment.slug === "pattern-hair-loss-treatment";
  const isFractionalCo2 = treatment.slug === "fractional-co2-laser-resurfacing";
  return <div className="treatment-detail-page">
    <TreatmentSchema treatment={treatment} pageUrl={pageUrl} faqs={faqs} profile={profile}/>
    <a className="clinic-skip" href="#treatment-detail-main">Skip to main content</a>
    <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} bookingHref={APPOINTMENT_URL}/>
    <main id="treatment-detail-main">
      <section className="treatment-detail-hero"><div className="site-chrome-shell treatment-detail-hero-grid"><div><nav className="treatment-breadcrumbs" aria-label="Breadcrumb"><Link href="/treatments">Treatments</Link><span>/</span><Link href={`/treatments/${treatment.categorySlug}`}>{treatment.categoryTitle}</Link></nav><h1>{isHairFall ? "Hair fall & hair loss treatment" : treatment.label}</h1><p className="treatment-detail-lede">{profile.summary}</p><div className="treatment-detail-actions"><a className="riva-button riva-button-primary" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Book appointment</a><a className="riva-button riva-button-secondary" href="#treatment-options">Understand the options</a></div></div><aside className="treatment-detail-summary"><span>Start with the right assessment</span><strong>Who might discuss this?</strong><ul>{profile.goodFor.map(x=><li key={x}>{x}</li>)}</ul><p>These concerns are starting points for a consultation, not confirmation that a procedure is appropriate.</p></aside></div></section>
      <nav className="site-chrome-shell treatment-jump-links" aria-label="On this page">{[...(isHairFall ? [['why-riva','Why Riva'],['hair-loss-signs','Signs'],['hair-loss-causes','Causes']] : []),['assessment','Assessment'],...(isPigmentation ? [['why-dark-marks-persist','Why dark marks persist']] : []),...(isMelasma ? [['why-melasma-needs-maintenance','Why maintenance matters']] : []),...(isHairFall ? [['hair-fall-consultation-walkthrough','Hair loss types and consultation']] : []),...(isPatternHairLoss ? [['why-hair-becomes-finer','Why hair becomes finer']] : []),...(isFractionalCo2 ? [['how-fractional-co2-works','How CO₂ works']] : []),['treatment-options','Options'],...(isPigmentation ? [['pigmentation-care-plan','Stepwise plan']] : []),...(isHairFall ? [['hair-fall-consultation-plan','Your consultation plan'],['hair-loss-care','Hair care']] : []),['course-and-recovery','Sessions & recovery'],...(isMelasma ? [['melasma-maintenance-review','Maintenance review']] : []),...(isPatternHairLoss ? [['what-progress-means','What progress means']] : []),...(isFractionalCo2 ? [['fractional-co2-healing-and-pigment','Healing & pigment']] : []),['outcomes-and-risks','Results & risks'],['treatment-faq-title','FAQs'],['clinic-and-cost','Cost & location'],['evidence-sources','References']].map(([id,label])=><a key={id} href={`#${id}`}>{label}</a>)}</nav>
      {isHairFall && <HairFallRivaApproach/>}
      <section className="treatment-detail-section treatment-detail-intro" id="assessment"><div className="site-chrome-shell treatment-detail-split"><div><h2>What should be assessed first?</h2></div><div><p className="treatment-detail-large">{profile.assessment}</p><p>Bring details of medicines, previous procedures, allergies and any changes in symptoms. The examination determines whether treatment, monitoring, investigations or referral is appropriate.</p></div></div></section>
      {isPigmentation && <PigmentationMechanism/>}
      {isMelasma && <MelasmaMaintenanceExplainer/>}
      {isHairFall && <HairFallConsultationExplainer/>}
      {isHairFall && <HairFallSymptomsAndCauses/>}
      {isPatternHairLoss && <PatternHairLossExplainer/>}
      {isFractionalCo2 && <FractionalCo2Explainer/>}
      <section className="treatment-detail-section" id="treatment-options"><div className="site-chrome-shell"><div className="treatment-detail-heading"><h2>{isHairFall ? "Hair loss treatment options at Riva" : "How do the options differ?"}</h2><p>{isHairFall ? "From personalised medical care to selected non-surgical treatments and hair transplantation, Dr Priyanka’s assessment guides the choice. Not every option is suitable for every type of hair loss; newer therapies require particular consideration of safety and evidence." : "These approaches have different roles. Your plan may use one, combine selected options or begin with further assessment."}</p></div><div className="treatment-options-list">{profile.options.map(o=><article key={o.name}><h3>{o.name}</h3>{o.links ? <div><p>{o.detail}</p><ul className="hair-fall-option-links">{o.links.map(link=><li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul></div> : <p>{o.detail}</p>}</article>)}</div></div></section>
      {isPigmentation && <PigmentationCarePlan/>}
      {isHairFall && <HairFallConsultationPlan/>}
      {isHairFall && <HairFallCarePointers/>}
      <section className="treatment-detail-section treatment-detail-process" id="course-and-recovery"><div className="site-chrome-shell treatment-detail-split"><div><h2>What does the course involve?</h2></div><div><h3>Sessions and follow-up</h3><p>{profile.course}</p><h3>Recovery and aftercare</h3><p>{profile.recovery}</p><p>Any session range is general planning information. The diagnosis, skin tone, response and healing may change the schedule.</p></div></div></section>
      {isMelasma && <MelasmaMaintenanceReview/>}
      {isPatternHairLoss && <PatternHairLossReview/>}
      {isFractionalCo2 && <FractionalCo2HealingAndPigment/>}
      <section className="treatment-detail-section treatment-detail-safety" id="outcomes-and-risks"><div className="site-chrome-shell treatment-detail-split"><div><h2>What outcome is realistic?</h2></div><div><h3>Expected response</h3><p>{profile.results}</p><h3>Risks and reasons to pause</h3><p>{profile.risks}</p></div></div></section>
      <section className="treatment-detail-section treatment-detail-faq" aria-labelledby="treatment-faq-title"><div className="site-chrome-shell treatment-detail-split"><div><h2 id="treatment-faq-title">Questions about {treatment.label.toLowerCase()}.</h2></div><div className="treatment-detail-faq-list">{faqs.map(f=><details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div></div></section>
      <TreatmentLocalCare treatment={treatment}/><RelatedTreatmentLinks related={related}/><TreatmentReferences profile={profile}/>
      <section className="treatment-detail-cta"><div className="site-chrome-shell treatment-detail-cta-inner"><div><h2>Discuss the right next step for your concern.</h2></div><a className="riva-button riva-button-primary" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Book appointment</a></div></section>
    </main><SiteFooter bookingHref={APPOINTMENT_URL}/><FloatingWhatsApp topic={treatment.label} />
  </div>;
}
