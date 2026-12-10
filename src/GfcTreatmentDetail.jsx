"use client";

import { localAreaSchema } from "./localAreas.js";
import { treatmentEvidence } from "./treatmentSchema.js";

import { SpecialistTreatmentContext } from "./TreatmentGuideParts.jsx";

import { useState } from "react";
import Link from "next/link";
import { FloatingWhatsApp, APPOINTMENT_URL, ArrowIcon, ConsultIcon, SiteFooter, SiteHeader, WHATSAPP_URL } from "./SiteChrome.jsx";

const faqs = [
  { question: "What is GFC hair treatment?", answer: "GFC stands for Growth Factor Concentrate. A small blood sample is processed in dedicated tubes to isolate a concentrated, cell-free preparation of platelet-derived growth factors. It is then injected into selected areas of the scalp as part of a dermatologist-led hair-loss plan." },
  { question: "How is GFC different from PRP?", answer: "Both are autologous treatments prepared from your own blood. PRP contains concentrated platelets, while GFC processing is designed to activate platelets and collect released growth factors with minimal cellular material. Neither is automatically the better option for every patient; the diagnosis, stage of hair loss, protocol and clinician’s assessment matter." },
  { question: "Who may benefit from GFC?", answer: "It may be considered for suitable men and women with early or moderate pattern hair loss, progressive thinning or reduced hair density. It cannot revive follicles that are permanently destroyed and is not a substitute for diagnosing thyroid disease, nutritional deficiency, scarring alopecia or other causes of shedding." },
  { question: "How many sessions are usually required?", answer: "Many treatment plans use three to four initial sessions, commonly spaced about a month apart. The exact number, interval and need for maintenance are decided after examining the scalp and reviewing response. A fixed package should not replace diagnosis." },
  { question: "When can results be assessed?", answer: "Reduced shedding may be noticed before visible improvement in density. Because hair grows slowly, meaningful assessment usually requires comparable photographs and clinical review over three to six months. Response varies and cannot be guaranteed." },
  { question: "Is GFC painful or does it require downtime?", answer: "Scalp injections can cause brief pinching, pressure or tenderness. Topical anaesthesia may be used when appropriate. Most people return to normal activity quickly, although temporary redness, swelling, soreness, itching, pinpoint bleeding or bruising can occur." },
  { question: "Are GFC results permanent?", answer: "No. GFC does not remove the underlying tendency to pattern hair loss or every trigger for shedding. Ongoing medical treatment, correction of contributing factors and maintenance sessions may be advised according to the diagnosis and response." },
  { question: "How much does GFC hair treatment cost in Bangalore?", answer: "Cost depends on the preparation system, number of sessions, extent of treatment and whether medical therapy or investigations are also needed. Riva provides a written treatment plan and exact cost after consultation rather than quoting a one-size-fits-all package." },
];

function GfcSchema({ pageUrl, profile }) {
  const origin = new URL("/", pageUrl).href.replace(/\/$/, "");
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "MedicalWebPage", ...treatmentEvidence(profile), "@id": `${pageUrl}#webpage`, name: "GFC Hair Treatment in Hennur, Bangalore", url: pageUrl, description: "A dermatologist-led guide to GFC hair treatment, including how it works, suitability, sessions, results, risks, aftercare and cost factors.", about: { "@id": `${pageUrl}#service` } },
    { "@type": ["MedicalTherapy", "Service"], "@id": `${pageUrl}#service`, name: "GFC hair treatment", provider: { "@id": `${origin}/#clinic` }, areaServed: [{ "@type": "City", name: "Bengaluru" }, ...localAreaSchema] },
    { "@type": "FAQPage", "@id": `${pageUrl}#faq`, mainEntity: [...faqs, ...(profile?.faqs || [])].map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
      { "@type": "ListItem", position: 2, name: "Treatments", item: `${origin}/treatments` },
      { "@type": "ListItem", position: 3, name: "Hair and scalp", item: `${origin}/treatments/hair-scalp` },
      { "@type": "ListItem", position: 4, name: "GFC hair treatment", item: pageUrl }
    ] }
  ] };
  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
}

function GfcMechanismAnimation() {
  return <div className="gfc-animation" aria-label="Animated explanation of how GFC is prepared and delivered to the scalp">
    <div className="gfc-animation-stage">
      <div className="gfc-animation-step gfc-blood-step">
        <span className="gfc-animation-label">01 Blood sample</span>
        <div className="gfc-tube" aria-hidden="true"><i className="gfc-blood" /><i className="gfc-plasma" /><i className="gfc-factor factor-one" /><i className="gfc-factor factor-two" /><i className="gfc-factor factor-three" /></div>
        <p>Platelets in your blood contain naturally occurring signalling proteins.</p>
      </div>
      <div className="gfc-flow-arrow" aria-hidden="true"><i /></div>
      <div className="gfc-animation-step gfc-concentrate-step">
        <span className="gfc-animation-label">02 Concentrate</span>
        <div className="gfc-vial" aria-hidden="true"><i className="gfc-gold-liquid" /><b className="gfc-spark s1" /><b className="gfc-spark s2" /><b className="gfc-spark s3" /></div>
        <p>Controlled activation and centrifugation isolate the growth-factor-rich fraction.</p>
      </div>
      <div className="gfc-flow-arrow" aria-hidden="true"><i /></div>
      <div className="gfc-animation-step gfc-scalp-step">
        <span className="gfc-animation-label">03 Scalp delivery</span>
        <div className="gfc-follicle-scene" aria-hidden="true">
          <i className="gfc-skin-line" /><i className="gfc-needle" /><i className="gfc-drop" />
          <i className="gfc-hair h1" /><i className="gfc-root r1" /><i className="gfc-halo halo1" />
          <i className="gfc-hair h2" /><i className="gfc-root r2" /><i className="gfc-halo halo2" />
          <i className="gfc-hair h3" /><i className="gfc-root r3" /><i className="gfc-halo halo3" />
        </div>
        <p>Micro-injections place the concentrate around selected viable follicles.</p>
      </div>
    </div>
    <div className="gfc-animation-caption"><span>What the signals may support</span><strong>Follicular activity</strong><i /><strong>Blood supply</strong><i /><strong>Hair calibre</strong></div>
  </div>;
}

export default function GfcTreatmentDetail({ pageUrl, treatment, profile, related = [] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const steps = [
    ["Blood collection", "A small blood sample is collected into dedicated GFC tubes under sterile conditions."],
    ["Platelet activation", "The preparation process encourages platelets to release naturally stored growth factors."],
    ["Separation", "Centrifugation separates the growth-factor-rich fraction from most blood cells and unwanted components."],
    ["Scalp delivery", "The concentrate is placed through small injections in the areas selected after scalp assessment."],
  ];
  return <div className="treatment-detail-page gfc-page">
    <GfcSchema pageUrl={pageUrl} profile={profile} />
    <a className="clinic-skip" href="#gfc-main">Skip to main content</a>
    <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} bookingHref={APPOINTMENT_URL} />
    <main id="gfc-main">
      <section className="treatment-detail-hero gfc-hero">
        <div className="site-chrome-shell treatment-detail-hero-grid">
          <div><p className="riva-eyebrow">Hair restoration at Riva</p><h1>GFC hair treatment</h1><p className="treatment-detail-lede">A concentrated, autologous growth-factor procedure used to support suitable hair follicles after the cause and stage of hair loss have been assessed.</p><div className="treatment-detail-actions"><a className="riva-button riva-button-primary" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Book a hair consultation <ArrowIcon /></a><a className="riva-button riva-button-secondary" href="#how-it-works">How it works</a></div></div>
          <aside className="treatment-detail-summary"><span>Clinical starting point</span><strong>GFC treats follicles, not every cause of hair fall.</strong><p>Diagnosis comes first. Blood tests, medical treatment or another procedure may be more relevant depending on why hair is shedding or thinning.</p></aside>
        </div>
      </section>

      <section className="treatment-detail-section treatment-detail-intro"><div className="site-chrome-shell treatment-detail-split"><div><p className="riva-eyebrow">GFC explained</p><h2>Growth factors isolated from your own blood</h2></div><div><p className="treatment-detail-large">Platelets store signalling proteins involved in tissue repair. GFC processing activates the platelets and isolates released growth factors into a concentrated preparation for scalp injection.</p><p>These signals may support the environment around viable follicles, encourage follicular activity and improve hair calibre in responsive patients. The preparation is autologous, meaning it comes from the patient’s own blood, but this does not make outcomes universal or the procedure risk-free.</p></div></div></section>

      <section className="treatment-detail-section gfc-animation-section" aria-labelledby="gfc-animation-title"><div className="site-chrome-shell"><div className="treatment-detail-heading"><p className="riva-eyebrow">How GFC works</p><h2 id="gfc-animation-title">From platelet signals to follicle support</h2><p className="gfc-section-note">A simplified visual explanation. GFC supports existing viable follicles; it does not create new follicles or reverse every cause of hair loss.</p></div><GfcMechanismAnimation /></div></section>

      <section id="how-it-works" className="treatment-detail-section treatment-detail-process"><div className="site-chrome-shell"><div className="treatment-detail-heading"><p className="riva-eyebrow">Inside the procedure</p><h2>From blood sample to targeted scalp treatment</h2><p className="gfc-section-note">The exact tube system, volume and injection pattern can vary by protocol.</p></div><ol className="gfc-process-grid">{steps.map(([title,text],i)=><li key={title}><span>{String(i+1).padStart(2,"0")}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></div></section>

      <section className="treatment-detail-section gfc-candidate-section"><div className="site-chrome-shell"><div className="treatment-detail-heading"><p className="riva-eyebrow">Suitability</p><h2>Where GFC may fit, and where it may not</h2></div><div className="gfc-two-cards"><article><h3>May be considered for</h3><ul><li>Early to moderate male or female pattern hair loss</li><li>Progressive thinning with viable miniaturised follicles</li><li>Reduced density or hair calibre in selected scalp areas</li><li>Patients seeking a non-surgical adjunct to medical care</li></ul></article><article><h3>Needs another approach or caution</h3><ul><li>Active scalp infection, inflammation or uncontrolled dandruff</li><li>Scarring alopecia or areas where follicles are permanently lost</li><li>Unexplained sudden shedding without diagnostic evaluation</li><li>Bleeding disorders, platelet problems or relevant medication risks</li><li>Pregnancy, significant illness or other contraindications identified by the doctor</li></ul></article></div></div></section>

      <section className="treatment-detail-section treatment-detail-safety"><div className="site-chrome-shell treatment-detail-split"><div><p className="riva-eyebrow">Benefits and limitations</p><h2>A supportive treatment, not a guaranteed cure</h2></div><div className="gfc-balance"><div><h3>Potential benefits</h3><ul><li>Uses a concentrate prepared from the patient’s own blood</li><li>Non-surgical, clinic-based procedure with limited downtime</li><li>May reduce shedding and improve density or shaft thickness in responders</li><li>Can complement evidence-based medical hair-loss treatment</li></ul></div><div><h3>Important limits</h3><ul><li>Response varies with diagnosis, follicle viability and disease stage</li><li>Visible change takes months because of the hair-growth cycle</li><li>It cannot reliably restore advanced bald areas without viable follicles</li><li>Maintenance may be needed because underlying hair loss can continue</li></ul></div></div></div></section>

      <section className="treatment-detail-section gfc-journey"><div className="site-chrome-shell"><div className="treatment-detail-heading"><p className="riva-eyebrow">Treatment journey</p><h2>What to expect before, during and after GFC</h2></div><div className="gfc-journey-grid"><article><span>Before</span><h3>Assessment and baseline</h3><p>Hair-loss history, scalp examination, medicines, nutrition and family history are reviewed. Dermoscopy, baseline photographs or blood tests may be advised.</p></article><article><span>During</span><h3>Preparation and injections</h3><p>The visit usually involves blood collection, processing and a series of small scalp injections. Numbing can be used when clinically appropriate.</p></article><article><span>After</span><h3>Short recovery</h3><p>Temporary soreness, redness, swelling, itching, pinpoint bleeding, headache or bruising may occur. Individual aftercare instructions take priority.</p></article><article><span>Review</span><h3>Measure over months</h3><p>Progress is assessed using shedding history, examination and comparable photographs. The plan is adjusted to response rather than continued automatically.</p></article></div></div></section>

      <section className="treatment-detail-section gfc-cost"><div className="site-chrome-shell treatment-detail-split"><div><p className="riva-eyebrow">Sessions and cost</p><h2>Why a consultation-based quote is more accurate</h2></div><div><p className="treatment-detail-large">Many protocols begin with three to four sessions at roughly monthly intervals, followed by review. That is a common framework, not a prescription for every patient.</p><p>Cost changes with the number of sessions, preparation system, treatment area, extent of hair loss, investigations and any combined medical treatment. Riva confirms the complete treatment and cost plan after assessment.</p><a className="riva-button riva-button-primary" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Get a personalised plan <ArrowIcon /></a></div></div></section>

      <section className="treatment-detail-section treatment-detail-faq"><div className="site-chrome-shell treatment-detail-split"><div><p className="riva-eyebrow">Patient questions</p><h2>GFC hair treatment FAQs</h2></div><div className="treatment-detail-faq-list">{faqs.map(item=><details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></div></section>

      <section className="treatment-detail-section treatment-detail-related"><div className="site-chrome-shell"><div className="treatment-detail-heading"><p className="riva-eyebrow">Compare options</p><h2>Related hair-loss care at Riva</h2></div><div className="treatment-detail-related-grid"><article><h3>Hair-fall consultation</h3><p>Identify the pattern, triggers and investigations required before choosing treatment.</p><Link href="/treatments/hair-fall-consultation">Read treatment guide <ArrowIcon /></Link></article><article><h3>PRP hair treatment</h3><p>Understand another autologous platelet-based procedural option for selected hair-loss plans.</p><Link href="/treatments/prp-hair-treatment">Read treatment guide <ArrowIcon /></Link></article><article><h3>Pattern hair-loss treatment</h3><p>Build a longer-term medical and procedural plan for androgenetic alopecia.</p><Link href="/treatments/pattern-hair-loss-treatment">Read treatment guide <ArrowIcon /></Link></article></div></div></section>

      <section className="treatment-detail-cta"><div className="site-chrome-shell treatment-detail-cta-inner"><div><p className="riva-eyebrow">Consult Dr Priyanka K</p><h2>Start with the reason for hair loss, then choose the procedure.</h2></div><a className="riva-button riva-button-primary" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Book an appointment <ArrowIcon /></a></div></section>
    <SpecialistTreatmentContext treatment={treatment} profile={profile} related={related}/>
    </main>
    <SiteFooter bookingHref={APPOINTMENT_URL} />
    <FloatingWhatsApp topic={treatment.label} />
  </div>;
}
