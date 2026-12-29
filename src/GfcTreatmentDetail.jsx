"use client";

import { localAreaSchema } from "./localAreas.js";
import { treatmentEvidence } from "./treatmentSchema.js";

import { SpecialistTreatmentContext } from "./TreatmentGuideParts.jsx";
import TreatmentVideoLink from "./TreatmentVideoLink.jsx";

import { useState } from "react";
import Link from "next/link";
import { FloatingWhatsApp, APPOINTMENT_URL, ArrowIcon, ConsultIcon, SiteFooter, SiteHeader, WHATSAPP_URL } from "./SiteChrome.jsx";

const faqs = [
  { question: "What is GFC hair treatment?", answer: "GFC stands for Growth Factor Concentrate. A small blood sample is processed in dedicated tubes to collect a concentrated preparation of released platelet-derived growth factors with minimal cellular material; the final composition varies by processing system. It is then injected into selected areas of the scalp as part of a dermatologist-led hair-loss plan." },
  { question: "How is GFC different from PRP?", answer: "Both are autologous treatments prepared from your own blood. PRP contains concentrated platelets, while GFC processing is designed to activate platelets and collect released growth factors with minimal cellular material. Neither is automatically the better option for every patient; the diagnosis, stage of hair loss, protocol and clinician’s assessment matter." },
  { question: "Who may benefit from GFC?", answer: "It may be considered for suitable men and women with early or moderate pattern hair loss, progressive thinning or reduced hair density. It cannot revive follicles that are permanently destroyed and is not a substitute for diagnosing thyroid disease, nutritional deficiency, scarring alopecia or other causes of shedding." },
  { question: "How many sessions are usually required?", answer: "Many treatment plans use three to four initial sessions, commonly spaced about a month apart. The exact number, interval and need for maintenance are decided after examining the scalp and reviewing response. A fixed package should not replace diagnosis." },
  { question: "When can results be assessed?", answer: "Reduced shedding may be noticed before visible improvement in density. Because hair grows slowly, meaningful assessment usually requires comparable photographs and clinical review over three to six months. Response varies and cannot be guaranteed." },
  { question: "Is GFC painful or does it require downtime?", answer: "Scalp injections can cause brief pinching, pressure or tenderness. Topical anaesthesia may be used when appropriate. Most people return to normal activity quickly, although temporary redness, swelling, soreness, itching, pinpoint bleeding or bruising can occur." },
  { question: "Are GFC results permanent?", answer: "No. GFC does not remove the underlying tendency to pattern hair loss or every trigger for shedding. Ongoing medical treatment, correction of contributing factors and maintenance sessions may be advised according to the diagnosis and response." },
  { question: "How much does GFC hair treatment cost in Bangalore?", answer: "Cost depends on the preparation system, number of sessions, extent of treatment and whether medical therapy or investigations are also needed. Riva provides a written treatment plan and exact cost after consultation rather than quoting a one-size-fits-all package." },
  { question: "Can the colour or clarity of a GFC preparation tell me whether it will work better?", answer: "No. Appearance alone cannot measure the biologically active factors, determine a person’s hair-loss diagnosis or demonstrate clinical benefit. Ask which preparation system is used and what evidence supports that specific process." },
  { question: "I have tried PRP before. Does a limited response mean GFC will work better?", answer: "Not necessarily. A previous response is useful clinical history, but it does not predict that a different blood-derived preparation will be more effective. Reviewing your diagnosis, other treatments and comparable examination or photographs can help the dermatologist decide whether a switch is sensible." },
  { question: "If I am already using prescribed hair-loss medicine, how does that affect GFC?", answer: "GFC may be discussed as an adjunct to medical treatment, where suitable. If several treatments are used together, it can be difficult to attribute any improvement to just one. Tell your dermatologist what you are taking and do not stop or alter prescribed treatment solely because you are considering GFC." },
  { question: "What if my scalp photographs look unchanged at the agreed review?", answer: "Discuss the findings before deciding on further sessions. Hair response depends on diagnosis, the condition of the follicles and other treatments. The clinician may compare photographs with scalp examination, reassess the cause, or adjust the plan rather than repeating injections automatically." },
];

function GfcSchema({ pageUrl, profile }) {
  const origin = new URL("/", pageUrl).href.replace(/\/$/, "");
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "MedicalWebPage", ...treatmentEvidence(profile), "@id": `${pageUrl}#webpage`, name: "GFC Hair Treatment in Hennur, Bangalore", url: pageUrl, description: "A dermatologist-led guide to GFC hair treatment, how it differs from PRP, suitability, risks, evidence, follow-up and cost factors.", about: { "@id": `${pageUrl}#service` } },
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

function GfcComparisonExplainer() {
  return <section className="treatment-detail-section gfc-comparison" id="gfc-versus-prp" aria-labelledby="gfc-comparison-heading">
    <div className="site-chrome-shell treatment-detail-split">
      <div>
        <h2 id="gfc-comparison-heading">PRP or GFC: same blood, different preparation</h2>
        <figure className="gfc-explainer">
          <video controls playsInline muted preload="metadata" poster="/gfc-hair-treatment/gfc-versus-prp-poster.png" width="1080" height="1080" aria-describedby="gfc-video-caption gfc-video-description">
            <source src="/gfc-hair-treatment/gfc-versus-prp.mp4" type="video/mp4" />
            Your browser does not support embedded video. Read the explanation alongside it.
          </video>
          <figcaption id="gfc-video-caption">PRP and GFC use different blood-derived preparations. Both aim to support viable follicles; the comparison is not a concentration scale or a prediction of regrowth.</figcaption>
          <TreatmentVideoLink slug="gfc-hair-treatment"/>
        </figure>
        <a className="riva-button riva-button-primary gfc-comparison-cta" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Book a hair and scalp consultation at Riva, Hennur</a>
      </div>
      <div>
        <p className="treatment-detail-large">Platelet-rich plasma (PRP) retains platelets in a plasma preparation. Growth factor concentrate (GFC) is prepared to collect signalling molecules released from activated platelets, with most cellular components separated out. Both are derived from the patient’s own blood. The distinction is in the preparation, not that one treatment necessarily creates more hair.</p>
        <p>Both approaches may support the biological environment of existing follicles in selected cases of pattern hair loss. The composition of the final preparation depends on the processing system; the name alone cannot tell you how a particular product will perform. The aim is not to create new follicles or replace medical assessment.</p>
        <p id="gfc-video-description">The video shows a blood sample branching into PRP, which contains platelets, and GFC, which collects released factors. A scalp schematic shows growth-factor signals around existing viable follicles. Concentration alone does not guarantee results. Diagnosis, other treatment and a defined review plan guide the choice; the video invites a dermatologist-led hair consultation at Riva in Hennur.</p>
        <p className="gfc-evidence">Source: <a href="https://doi.org/10.25259/JCAS_46_2026" target="_blank" rel="noreferrer">Choubey and colleagues, randomized comparative study, J Cutan Aesthet Surg 2026</a>.</p>
      </div>
    </div>
  </section>;
}

function GfcComparisonReview() {
  return <section className="treatment-detail-section gfc-comparison-review" id="gfc-compare-response" aria-labelledby="gfc-review-heading">
    <div className="site-chrome-shell treatment-detail-split">
      <div><h2 id="gfc-review-heading">How should you compare the options?</h2></div>
      <div>
        <p>A small randomized study of 44 people with pattern hair loss compared GFC and PRP while both groups also received topical minoxidil. Both groups improved on the investigators’ measure of thicker versus finer hair; the study did not establish that one produces better regrowth for everyone. Because both groups used concurrent medication, the study also cannot establish the benefit of either injection on its own. A separate five-person GFC report described encouraging changes, but its small uncontrolled design limits certainty.</p>
        <p className="gfc-evidence">Sources: <a href="https://doi.org/10.25259/JCAS_46_2026" target="_blank" rel="noreferrer">Comparative trial</a>; <a href="https://pubmed.ncbi.nlm.nih.gov/39070330/" target="_blank" rel="noreferrer">Bhargava and colleagues, 2024</a>.</p>
        <h3>What are we treating?</h3>
        <p>Establish whether thinning reflects <Link href="/treatments/pattern-hair-loss-treatment">pattern hair loss</Link>, a temporary shedding trigger or a different scalp condition. Treatment should address the cause first.</p>
        <h3>What would count as a response?</h3>
        <p>Agree on a specific scalp area and a consistent way to compare hair calibre, density and photographs. Reduced shedding alone does not necessarily establish thicker new growth. Discuss the proposed timing of review rather than continuing injections by default.</p>
        <h3>What else is contributing?</h3>
        <p>If medication or other treatments are started or changed at the same time, keep a record. The result reflects the whole plan, not necessarily GFC alone.</p>
        <p>GFC is an injection procedure and can involve soreness, bruising, swelling, bleeding or infection. Seek medical advice for worsening pain, spreading redness, discharge or fever. The decision to continue, change or defer treatment should also reflect costs, recovery and actual progress.</p>
        <p className="gfc-evidence">Source: <a href="https://www.aad.org/public/diseases/hair-loss/treatment/diagnosis-treat" target="_blank" rel="noreferrer">American Academy of Dermatology, hair loss diagnosis and treatment</a>.</p>
      </div>
    </div>
  </section>;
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
          <div><h1>GFC hair treatment</h1><p className="treatment-detail-lede">A concentrated, autologous growth-factor procedure used to support suitable hair follicles after the cause and stage of hair loss have been assessed.</p><div className="treatment-detail-actions"><a className="riva-button riva-button-primary" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Book a hair consultation <ArrowIcon /></a><a className="riva-button riva-button-secondary" href="#how-it-works">How it works</a></div></div>
          <aside className="treatment-detail-summary"><span>Clinical starting point</span><strong>GFC treats follicles, not every cause of hair fall.</strong><p>Diagnosis comes first. Blood tests, medical treatment or another procedure may be more relevant depending on why hair is shedding or thinning.</p></aside>
        </div>
      </section>

      <section className="treatment-detail-section treatment-detail-intro"><div className="site-chrome-shell treatment-detail-split"><div><h2>Growth factors isolated from your own blood</h2></div><div><p className="treatment-detail-large">Platelets store signalling proteins involved in tissue repair. GFC processing activates the platelets and isolates released growth factors into a concentrated preparation for scalp injection.</p><p>These signals may support the environment around viable follicles, encourage follicular activity and improve hair calibre in responsive patients. The preparation is autologous, meaning it comes from the patient’s own blood, but this does not make outcomes universal or the procedure risk-free.</p></div></div></section>

      <GfcComparisonExplainer />

      <section id="how-it-works" className="treatment-detail-section treatment-detail-process"><div className="site-chrome-shell"><div className="treatment-detail-heading"><h2>From blood sample to targeted scalp treatment</h2><p className="gfc-section-note">The exact tube system, volume and injection pattern can vary by protocol.</p></div><ol className="gfc-process-grid">{steps.map(([title,text],i)=><li key={title}><span>{String(i+1).padStart(2,"0")}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></div></section>

      <section className="treatment-detail-section gfc-candidate-section"><div className="site-chrome-shell"><div className="treatment-detail-heading"><h2>Where GFC may fit, and where it may not</h2></div><div className="gfc-two-cards"><article><h3>May be considered for</h3><ul><li>Early to moderate male or female pattern hair loss</li><li>Progressive thinning with viable miniaturised follicles</li><li>Reduced density or hair calibre in selected scalp areas</li><li>Patients seeking a non-surgical adjunct to medical care</li></ul></article><article><h3>Needs another approach or caution</h3><ul><li>Active scalp infection, inflammation or uncontrolled dandruff</li><li>Scarring alopecia or areas where follicles are permanently lost</li><li>Unexplained sudden shedding without diagnostic evaluation</li><li>Bleeding disorders, platelet problems or relevant medication risks</li><li>Pregnancy, significant illness or other contraindications identified by the doctor</li></ul></article></div></div></section>

      <section className="treatment-detail-section treatment-detail-safety"><div className="site-chrome-shell treatment-detail-split"><div><h2>A supportive treatment, not a guaranteed cure</h2></div><div className="gfc-balance"><div><h3>Potential benefits</h3><ul><li>Uses a concentrate prepared from the patient’s own blood</li><li>Non-surgical, clinic-based procedure with limited downtime</li><li>May reduce shedding and improve density or shaft thickness in responders</li><li>Can complement evidence-based medical hair-loss treatment</li></ul></div><div><h3>Important limits</h3><ul><li>Response varies with diagnosis, follicle viability and disease stage</li><li>Visible change takes months because of the hair-growth cycle</li><li>It cannot reliably restore advanced bald areas without viable follicles</li><li>Maintenance may be needed because underlying hair loss can continue</li></ul></div></div></div></section>

      <GfcComparisonReview />

      <section className="treatment-detail-section gfc-journey"><div className="site-chrome-shell"><div className="treatment-detail-heading"><h2>What to expect before, during and after GFC</h2></div><div className="gfc-journey-grid"><article><span>Before</span><h3>Assessment and baseline</h3><p>Hair-loss history, scalp examination, medicines, nutrition and family history are reviewed. Dermoscopy, baseline photographs or blood tests may be advised.</p></article><article><span>During</span><h3>Preparation and injections</h3><p>The visit usually involves blood collection, processing and a series of small scalp injections. Numbing can be used when clinically appropriate.</p></article><article><span>After</span><h3>Short recovery</h3><p>Temporary soreness, redness, swelling, itching, pinpoint bleeding, headache or bruising may occur. Individual aftercare instructions take priority.</p></article><article><span>Review</span><h3>Measure over months</h3><p>Progress is assessed using shedding history, examination and comparable photographs. The plan is adjusted to response rather than continued automatically.</p></article></div></div></section>

      <section className="treatment-detail-section gfc-cost"><div className="site-chrome-shell treatment-detail-split"><div><h2>Why a consultation-based quote is more accurate</h2></div><div><p className="treatment-detail-large">Many protocols begin with three to four sessions at roughly monthly intervals, followed by review. That is a common framework, not a prescription for every patient.</p><p>Cost changes with the number of sessions, preparation system, treatment area, extent of hair loss, investigations and any combined medical treatment. Riva confirms the complete treatment and cost plan after assessment.</p><a className="riva-button riva-button-primary" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Get a personalised plan <ArrowIcon /></a></div></div></section>

      <section className="treatment-detail-section treatment-detail-faq"><div className="site-chrome-shell treatment-detail-split"><div><h2>GFC hair treatment FAQs</h2></div><div className="treatment-detail-faq-list">{faqs.map(item=><details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></div></section>

      <section className="treatment-detail-section treatment-detail-related"><div className="site-chrome-shell"><div className="treatment-detail-heading"><h2>Related hair-loss care at Riva</h2></div><div className="treatment-detail-related-grid"><article><h3>Hair-fall consultation</h3><p>Identify the pattern, triggers and investigations required before choosing treatment.</p><Link href="/treatments/hair-fall-consultation">Read treatment guide <ArrowIcon /></Link></article><article><h3>PRP hair treatment</h3><p>Understand another autologous platelet-based procedural option for selected hair-loss plans.</p><Link href="/treatments/prp-hair-treatment">Read treatment guide <ArrowIcon /></Link></article><article><h3>Pattern hair-loss treatment</h3><p>Build a longer-term medical and procedural plan for androgenetic alopecia.</p><Link href="/treatments/pattern-hair-loss-treatment">Read treatment guide <ArrowIcon /></Link></article></div></div></section>

      <section className="treatment-detail-cta"><div className="site-chrome-shell treatment-detail-cta-inner"><div><h2>Start with the reason for hair loss, then choose the procedure.</h2></div><a className="riva-button riva-button-primary" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Book an appointment <ArrowIcon /></a></div></section>
    <SpecialistTreatmentContext treatment={treatment} profile={profile} related={related}/>
    </main>
    <SiteFooter bookingHref={APPOINTMENT_URL} />
    <FloatingWhatsApp topic={treatment.label} />
  </div>;
}
