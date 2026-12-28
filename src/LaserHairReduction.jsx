"use client";

import TreatmentVideoLink from "./TreatmentVideoLink.jsx";

import { localAreaSchema } from "./localAreas.js";
import { treatmentEvidence } from "./treatmentSchema.js";

import { SpecialistTreatmentContext } from "./TreatmentGuideParts.jsx";

import { useMemo, useState } from "react";
import { FloatingWhatsApp, APPOINTMENT_URL, ArrowIcon, ConsultIcon, SiteFooter, SiteHeader, WHATSAPP_URL } from "./SiteChrome.jsx";

const phone = "+917259218282";
const whatsapp = "917259218282";

const faqs = [
  {
    question: "Is laser hair reduction permanent?",
    answer:
      "Laser treatment is intended for long-term hair reduction, not a guarantee that every hair will be permanently removed. Maintenance sessions may be needed because hormonal changes and new follicle activity can affect regrowth.",
  },
  {
    question: "How many laser hair reduction sessions are usually needed?",
    answer:
      "A series is normally required because hair follicles respond at different stages of the growth cycle. Mayo Clinic describes a typical initial course of four to eight visits spaced several weeks apart. Your actual session count and interval depend on the body area, hair characteristics, skin type, response and clinical assessment; maintenance may be needed.",
  },
  {
    question: "Does laser hair reduction work on all hair colours?",
    answer:
      "The laser targets pigment in the hair follicle, so darker coarse hair generally responds more predictably than very light, grey, white or fine hair. Suitability is assessed before a package is recommended.",
  },
  {
    question: "Can laser hair reduction be done on Indian skin tones?",
    answer:
      "It can be considered across a range of Indian skin tones when the device settings, wavelength, cooling and treatment plan are selected appropriately by a trained provider after assessment.",
  },
  {
    question: "What should I avoid before a session?",
    answer:
      "Avoid waxing, threading or plucking the treatment area because the follicle must remain available as a target. Follow the clinic’s instructions regarding shaving, sun exposure, active products and medicines.",
  },
  {
    question: "What package offers are available at Riva?",
    answer:
      "Riva currently offers multi-session and multi-area package options. The applicable offer and total cost are confirmed after assessing the treatment areas, hair pattern and expected session plan.",
  },
  {
    question: "Why do I still see hair after my laser session?",
    answer: "Treated hairs can take time to shed. They may look as though they are still growing while they are being released. Newly visible hair can also come from follicles that were in another phase of growth at treatment. Discuss persistent or unexpected growth at your follow-up.",
  },
  {
    question: "What if I miss a scheduled session?",
    answer: "Contact the clinic to arrange a suitable next appointment. The treatment area, current regrowth and skin response help determine timing; don't assume that a missed visit can be made up by scheduling sessions closer together.",
  },
  {
    question: "Can laser treat hair caused by hormonal changes?",
    answer: "Laser can reduce suitable existing hair, but it does not treat a hormonal condition that may drive additional growth. Discuss new or increasing facial hair, other symptoms and any relevant diagnosis or medication so your clinician can assess whether additional care is needed.",
  },
  {
    question: "Can laser sometimes make hair growth worse?",
    answer: "Uncommonly, yes. Increased hair after laser or light-based hair removal is called paradoxical hypertrichosis. It is more commonly reported in the face or neck than other sites. If hair becomes noticeably denser or coarser, seek clinical review before deciding on further treatment.",
  },
];

const areas = [
  "Face & upper lip",
  "Underarms",
  "Arms & legs",
  "Bikini line",
  "Back & chest",
  "Full body",
  "Beard shaping",
  "Custom combinations",
];

function LaserSchema({ pageUrl, profile }) {
  const origin = new URL("/", pageUrl).href.replace(/\/$/, "");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Laser Hair Reduction in Hennur, Bangalore | Riva Clinic",
        description:
          "Dermatologist-led laser hair reduction using Reveal laser technology at Riva Skin Clinic in Hennur, Bengaluru, with package options after assessment.",
        inLanguage: "en-IN",
        ...treatmentEvidence(profile),
        about: { "@id": `${pageUrl}#procedure` },
        publisher: { "@id": `${origin}/#clinic` },
      },
      {
        "@type": ["MedicalClinic", "LocalBusiness"],
        "@id": `${origin}/#clinic`,
        areaServed: localAreaSchema,
        name: "Riva Skin, Hair and Aesthetics",
        telephone: phone,
        email: "info@riva.skin",
        url: origin,
        medicalSpecialty: "Dermatology",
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
        "@type": "MedicalProcedure",
        "@id": `${pageUrl}#procedure`,
        name: "Laser hair reduction",
        alternateName: ["Laser hair removal", "LHR treatment"],
        procedureType: "NoninvasiveProcedure",
        bodyLocation: "Face and body",
        howPerformed:
          "A trained provider delivers controlled laser energy to selected hair-bearing areas using settings chosen for the patient's skin and hair characteristics.",
        preparation:
          "Treatment suitability, skin type, hair characteristics, medicines, sun exposure and the intended treatment area are reviewed before treatment.",
        followup:
          "Patients follow area-specific aftercare and return at planned intervals based on hair-growth cycles and treatment response.",
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: [...faqs, ...(profile?.faqs || [])].map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
          { "@type": "ListItem", position: 2, name: "Treatments", item: `${origin}/treatments` },
          { "@type": "ListItem", position: 3, name: "Laser Hair Reduction", item: pageUrl },
        ],
      },
    ],
  };

  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
}

export function FollicleVisual() {
  return (
    <div className="laser-visual" aria-label="Illustration of laser energy targeting a hair follicle">
      <div className="laser-machine-label">
        <span>Reveal</span>
        <small>Laser technology at Riva</small>
      </div>
      <div className="laser-beam" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="laser-skin-model" aria-hidden="true">
        <span className="laser-surface">Skin surface</span>
        <span className="laser-hair" />
        <span className="laser-follicle" />
        <span className="laser-target" />
      </div>
      <div className="laser-visual-steps">
        <span><b>01</b> Assess</span>
        <span><b>02</b> Customise</span>
        <span><b>03</b> Treat</span>
      </div>
    </div>
  );
}

export default function LaserHairReduction({ pageUrl, treatment, profile, related = [] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const bookingHref = APPOINTMENT_URL;

  return (
    <div className="laser-page">
      <LaserSchema pageUrl={pageUrl} profile={profile} />
      <a className="clinic-skip" href="#main-content">Skip to main content</a>
      <SiteHeader
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        bookingHref={bookingHref}
      />

      <main id="main-content">
        <section className="laser-hero">
          <div className="site-chrome-shell laser-hero-grid">
            <div className="laser-hero-copy">

              <h1>Laser hair reduction, planned for your skin.</h1>
              <p className="laser-lede">
                Reduce unwanted facial and body hair with a clinically planned series using Riva’s
                Reveal laser platform, customised to your skin tone, hair pattern and treatment area.
              </p>
              <div className="laser-actions">
                <a className="laser-button laser-button-gold riva-button riva-button-primary" href={bookingHref} target="_blank" rel="noreferrer">
                  Check current package offers <ArrowIcon />
                </a>
                <a className="laser-text-link" href="#treatment">Understand the treatment</a>
              </div>
              <div className="laser-offer-note">
                <strong>Package offers available</strong>
                <span>Multi-session and multi-area options. Final pricing follows assessment.</span>
              </div>
            </div>
            <FollicleVisual />
          </div>
        </section>

        <section className="laser-section laser-intro" id="treatment">
          <div className="site-chrome-shell laser-split">
            <div>
              <p className="laser-index">01 - Treatment</p>
              <h2>Long-term reduction, not an instant promise.</h2>
            </div>
            <div className="laser-copy">
              <p className="laser-lead">
                Laser hair reduction uses controlled light energy to target pigment within active
                hair follicles. Because follicles cycle through different growth stages, treatment
                is delivered as a planned series rather than a single session.
              </p>
              <p>
                Results vary with hair colour, thickness, skin tone, hormones, treatment area,
                settings and adherence to the schedule. A consultation establishes suitability and
                realistic expectations before a package is selected.
              </p>
            </div>
          </div>
        </section>

        <section className="laser-section laser-mechanism" id="how-laser-targets-the-root" aria-labelledby="laser-mechanism-heading">
          <div className="site-chrome-shell">
            <p className="laser-index">How it works</p>
            <h2 id="laser-mechanism-heading">Why laser hair reduction is a series.</h2>
            <div className="laser-explainer-grid">
              <figure className="laser-explainer-figure">
                <video controls playsInline muted preload="none" poster="/laser-hair-reduction/root-mechanism-poster.png" width="1080" height="1080" aria-describedby="laser-video-caption laser-video-description">
                  <source src="/laser-hair-reduction/root-mechanism.mp4" type="video/mp4" />
                  Your browser does not support embedded video. Read the explanation alongside it.
                </video>
                <figcaption id="laser-video-caption">How laser targets the root • 35-second silent, captioned illustration.</figcaption>
              <TreatmentVideoLink slug="laser-hair-reduction"/>
                <p>Conceptual illustration, not a patient outcome or treatment setting guide.</p>
              </figure>
              <div className="laser-copy laser-explainer-copy" id="laser-video-description">
                <p className="laser-lead">Hair follicles take turns growing and resting. Laser light is absorbed by pigment in suitable hairs, producing heat that can impair the follicle's ability to grow hair. Hairs in the active growth (anagen) phase tend to respond better. Other follicles may enter that phase between visits.</p>
                <p>This is why appointment spacing matters. The interval varies with the body area and individual response. The aim is sustained reduction in unwanted hair, not a promise that every follicle will stop growing.</p>
                <div className="laser-session-guide">
                  <strong>4–8 sessions</strong>
                  <div><h3>Typical initial course</h3><p>Mayo Clinic describes four to eight visits, usually separated by several weeks. Your clinician will personalise the count and interval. Regrowth may be finer or less dense; some hair may return and maintenance may be helpful.</p></div>
                </div>
                <p className="laser-evidence-note">General evidence: <a href="https://www.mayoclinic.org/tests-procedures/laser-hair-removal/about/pac-20394555" target="_blank" rel="noreferrer">Mayo Clinic</a> and <a href="https://pubmed.ncbi.nlm.nih.gov/10637001/" target="_blank" rel="noreferrer">Kolinko et al., hair-growth phase and laser response</a>. These describe general principles, not Reveal-specific outcomes or fixed Riva protocols.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="laser-section laser-tech">
          <div className="site-chrome-shell laser-tech-grid">
            <div className="laser-tech-card">
              <p className="laser-index">02 - Technology</p>
              <h2>Why Riva uses Reveal.</h2>
              <p>
                Riva’s Reveal laser platform supports controlled, customisable treatment planning.
                Device parameters are selected for the treatment area and individual skin-and-hair
                profile rather than using one setting for every patient.
              </p>
            </div>
            <div className="laser-principles">
              {[
                ["Assessment first", "Skin tone, hair calibre, medical history and recent sun exposure are reviewed."],
                ["Area-specific settings", "The face, underarms, legs and other areas require different planning."],
                ["Cooling and comfort", "Comfort measures and skin response are monitored during treatment."],
                ["Response-led reviews", "Settings and intervals can be adjusted according to clinical response."],
              ].map(([title, text], index) => (
                <article key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="laser-section laser-areas" id="results">
          <div className="site-chrome-shell">
            <div className="laser-section-head">
              <div>
                <p className="laser-index">03 - Treatment areas</p>
                <h2>Build a package around the areas you need.</h2>
              </div>
              <p>Ask about current multi-area and multi-session combinations during assessment.</p>
            </div>
            <div className="laser-area-grid">
              {areas.map((area, index) => (
                <article key={area}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{area}</h3>
                </article>
              ))}
            </div>
            <aside className="laser-hormone-note" aria-labelledby="laser-hormone-heading">
              <h3 id="laser-hormone-heading">Facial hair and hormonal factors</h3>
              <div>
                <p>Unwanted hair on the chin or upper lip can sometimes be related to an underlying hormonal condition. Laser treatment can reduce suitable existing hair but does not correct the underlying cause. If facial hair has recently increased or is associated with other symptoms, tell your clinician so the need for further assessment can be considered.</p>
                <p>For facial and neck areas, discuss whether fine hair is an appropriate target and the uncommon possibility of increased hair growth after laser or light-based treatment.</p>
                <p className="laser-evidence-note">General evidence: <a href="https://www.mayoclinic.org/tests-procedures/laser-hair-removal/about/pac-20394555" target="_blank" rel="noreferrer">Mayo Clinic</a> and <a href="https://pubmed.ncbi.nlm.nih.gov/34057666/" target="_blank" rel="noreferrer">Snast et al., systematic review</a>.</p>
              </div>
            </aside>
          </div>
        </section>

        <section className="laser-section laser-process">
          <div className="site-chrome-shell">
            <p className="laser-index">04 - Your visit</p>
            <h2>What the treatment path looks like.</h2>
            <div className="laser-process-grid">
              {[
                ["Consultation", "Review skin type, hair pattern, treatment goals and relevant medical history."],
                ["Patch test or planning", "Confirm suitability and select initial device parameters where clinically indicated."],
                ["Treatment series", "Attend sessions at intervals based on the body area and hair-growth cycle."],
                ["Review and maintain", "Evaluate reduction, adjust the plan and discuss maintenance when needed."],
              ].map(([title, text], index) => (
                <article key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="laser-section laser-between" id="between-sessions" aria-labelledby="laser-between-heading">
          <div className="site-chrome-shell">
            <p className="laser-index">Between visits</p>
            <h2 id="laser-between-heading">What happens between sessions?</h2>
            <div className="laser-between-grid">
              <article><h3>Shedding</h3><p>Treated hair may still be visible initially and gradually come away over subsequent days or weeks.</p></article>
              <article><h3>New growth</h3><p>Hairs in different growth phases may become visible later. Some regrowth can occur even after a course.</p></article>
              <article><h3>Review over time</h3><p>Compare hair density, thickness and how often hair removal is needed, rather than judging treatment from one day. Discuss the pattern with your clinician before the next session.</p></article>
            </div>
            <div className="laser-copy laser-aftercare-note">
              <p>Mild irritation can settle after treatment. Follow the clinic's sun-protection and skin-care instructions. Contact the clinic promptly if pain worsens, blistering develops or there is a concerning change in skin colour. Some pigment changes can persist.</p>
              <p className="laser-evidence-note">General evidence: <a href="https://www.aad.org/public/cosmetic/hair-removal/laser-hair-removal-faqs" target="_blank" rel="noreferrer">AAD</a> and <a href="https://www.plasticsurgery.org/news/blog/laser-hair-removal-a-step-by-step-process" target="_blank" rel="noreferrer">ASPS</a>.</p>
            </div>
          </div>
        </section>

        <section className="laser-section laser-safety" id="safety">
          <div className="site-chrome-shell laser-split">
            <div>
              <p className="laser-index">05 - Safety</p>
              <h2>Technique and settings matter.</h2>
            </div>
            <div className="laser-copy">
              <p className="laser-lead">
                Temporary redness, warmth or perifollicular swelling may occur. Burns, pigment
                changes, blistering or scarring are uncommon but possible, particularly when
                treatment parameters or aftercare are unsuitable.
              </p>
              <p>
                Tell the clinic about medicines, active skin conditions, recent tanning, pregnancy,
                keloid tendency and previous reactions. Follow the prescribed sun-protection,
                shaving and skincare instructions before and after each session.
              </p>
            </div>
          </div>
        </section>

        <section className="laser-section laser-faq" id="faq">
          <div className="site-chrome-shell laser-faq-grid">
            <div>
              <p className="laser-index">06 - FAQs</p>
              <h2>Questions before choosing a package.</h2>
              <p>Individual suitability, session count and offer eligibility are confirmed in clinic.</p>
            </div>
            <div className="laser-accordion">
              {faqs.map((item, index) => {
                const open = activeFaq === index;
                return (
                  <article className={open ? "is-open" : ""} key={item.question}>
                    <h3>
                      <button type="button" aria-expanded={open} aria-controls={`laser-faq-answer-${index}`} onClick={() => setActiveFaq(open ? -1 : index)}>
                        <span>{item.question}</span><b aria-hidden="true">+</b>
                      </button>
                    </h3>
                    <p id={`laser-faq-answer-${index}`} hidden={!open}>{item.answer}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="laser-section laser-consultation" id="consultation">
          <div className="site-chrome-shell laser-consultation-grid">
            <div>
              <p className="laser-index">Package consultation</p>
              <h2>Choose areas after assessment. Then choose the offer.</h2>
              <p>
                Request the current package options for the areas you want treated. Riva will confirm
                suitability, proposed sessions, inclusions, validity and total cost before purchase.
              </p>
            </div>
            <div className="laser-consultation-actions">
              <a className="laser-button laser-button-gold riva-button riva-button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                Get package details on WhatsApp <ArrowIcon />
              </a>
              <a href={`tel:${phone}`}>Call +91 72592 18282</a>
              <small>Offers are subject to consultation, availability, package terms and treatment-area eligibility.</small>
            </div>
          </div>
        </section>
      <SpecialistTreatmentContext treatment={treatment} profile={profile} related={related}/>
    </main>

      <SiteFooter
        bookingHref={bookingHref}
        evidenceNote="Educational information only. Laser suitability, settings, expected reduction and package terms require an individual assessment."
      />
      <FloatingWhatsApp topic="laser hair reduction" className="laser-floating" />
    </div>
  );
}
