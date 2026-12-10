"use client";

import { localAreaSchema } from "./localAreas.js";
import { treatmentEvidence } from "./treatmentSchema.js";

import { useEffect, useMemo, useState } from "react";
import { SpecialistTreatmentContext } from "./TreatmentGuideParts.jsx";
import { clinic, comparison, faqs, quickFacts, sources, timeline } from "./content.js";
import { FloatingWhatsApp, APPOINTMENT_URL, SiteFooter, SiteHeader, WHATSAPP_URL } from "./SiteChrome.jsx";

const whatsappBase = `https://wa.me/${clinic.whatsapp}`;

const iconPaths = {
  ArrowDown: ["M12 5v14", "m6 13 6 6 6-6"],
  ArrowRight: ["M5 12h14", "m13 6 6 6-6 6"],
  Check: ["m5 12 4 4L19 6"],
  ChevronDown: ["m6 9 6 6 6-6"],
  CircleAlert: ["M12 8v4", "M12 16h.01", "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0"],
  Menu: ["M4 7h16", "M4 12h16", "M4 17h16"],
  MessageCircle: ["M21 15a4 4 0 0 1-4 4H8l-5 3 2-5a8 8 0 1 1 16-2"],
  Phone: ["M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c1 .3 1.9.6 2.9.7A2 2 0 0 1 22 16.9Z"],
  ShieldCheck: ["M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3v8Z", "m9 12 2 2 4-4"],
  X: ["M18 6 6 18", "m6 6 12 12"],
};

function Icon({ name, size = 24, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {iconPaths[name].map((path) => (
        <path d={path} key={path} />
      ))}
    </svg>
  );
}

const ArrowDown = (props) => <Icon name="ArrowDown" {...props} />;
const ArrowRight = (props) => <Icon name="ArrowRight" {...props} />;
const Check = (props) => <Icon name="Check" {...props} />;
const ChevronDown = (props) => <Icon name="ChevronDown" {...props} />;
const CircleAlert = (props) => <Icon name="CircleAlert" {...props} />;
const MessageCircle = (props) => <Icon name="MessageCircle" {...props} />;
const Phone = (props) => <Icon name="Phone" {...props} />;
const ShieldCheck = (props) => <Icon name="ShieldCheck" {...props} />;

function buildWhatsAppUrl(message) {
  return `${whatsappBase}?text=${encodeURIComponent(message)}`;
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Animated illustration showing how Sculptra stimulates collagen">
      <div className="mechanism-header">
        <span>HOW SCULPTRA WORKS</span>
        <span className="animation-status"><i /> 12-week process</span>
      </div>
      <svg
        className="mechanism-svg"
        viewBox="0 0 560 470"
        role="img"
        aria-labelledby="mechanism-title mechanism-description"
      >
        <title id="mechanism-title">How Sculptra works beneath the skin</title>
        <desc id="mechanism-description">
          An injection places PLLA particles beneath the skin. The particles stimulate a gradual
          collagen response, creating a denser collagen network over time.
        </desc>
        <defs>
          <linearGradient id="skinSurface" x1="0" x2="1">
            <stop offset="0" stopColor="#d99a83" />
            <stop offset="0.5" stopColor="#edbea9" />
            <stop offset="1" stopColor="#d7957d" />
          </linearGradient>
          <linearGradient id="dermisLayer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0d6c9" />
            <stop offset="1" stopColor="#d9b7aa" />
          </linearGradient>
          <filter id="particleGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <clipPath id="tissueClip">
            <path d="M56 136C140 116 220 150 303 128c83-22 142-2 201 11v251H56Z" />
          </clipPath>
        </defs>

        <g className="skin-model">
          <path
            className="skin-surface"
            d="M56 136C140 116 220 150 303 128c83-22 142-2 201 11v38c-78-18-139-30-210-9-89 26-160-10-237 8Z"
            fill="url(#skinSurface)"
          />
          <path
            d="M56 176c77-18 148 18 237-8 71-21 132-9 210 9v213H56Z"
            fill="url(#dermisLayer)"
          />
          <path className="tissue-line" d="M56 227c84-16 156 16 239-7 74-20 137-7 208 10" />
          <path className="tissue-line tissue-line-soft" d="M56 322c86 22 154-15 245 7 80 20 143 4 202-6" />
        </g>

        <g className="injection-stage">
          <g className="syringe">
            <path d="M391 24 273 183" />
            <path d="m379 14 23 18" />
            <path d="m369 26 21 16" />
            <path d="m273 183-17 31" />
            <rect x="316" y="65" width="81" height="30" rx="6" transform="rotate(-53 316 65)" />
            <path d="m333 59 35 26" />
          </g>
          <circle className="placement-pulse pulse-a" cx="256" cy="214" r="14" />
          <circle className="placement-pulse pulse-b" cx="256" cy="214" r="14" />
        </g>

        <g className="particles" clipPath="url(#tissueClip)" filter="url(#particleGlow)">
          <circle cx="247" cy="227" r="4" />
          <circle cx="270" cy="236" r="3" />
          <circle cx="232" cy="249" r="3.5" />
          <circle cx="288" cy="258" r="4" />
          <circle cx="255" cy="274" r="3" />
          <circle cx="307" cy="232" r="3" />
          <circle cx="215" cy="279" r="3" />
          <circle cx="325" cy="276" r="3.5" />
          <circle cx="284" cy="299" r="3" />
        </g>

        <g className="collagen-network" clipPath="url(#tissueClip)">
          <path d="M102 271c38-35 72 27 111-1s70-26 103 4 73 30 116-4" />
          <path d="M89 309c44 29 78-26 122 3s77 26 116-4 79-25 119 5" />
          <path d="M111 348c35-37 74 28 112-5s73-27 111 7 72 25 102-6" />
          <path d="M141 244c-7 34 24 48 5 80s12 55 3 84" />
          <path d="M214 231c12 33-18 54 2 84s-8 61 5 91" />
          <path d="M302 222c-11 39 23 57 3 90s13 58 5 91" />
          <path d="M389 232c14 34-17 52 4 83s-6 59 8 83" />
        </g>

        <g className="fibroblasts" clipPath="url(#tissueClip)">
          <g transform="translate(173 288)"><ellipse rx="18" ry="7" /><circle r="3" /></g>
          <g transform="translate(340 307) rotate(-18)"><ellipse rx="18" ry="7" /><circle r="3" /></g>
          <g transform="translate(268 352) rotate(12)"><ellipse rx="18" ry="7" /><circle r="3" /></g>
        </g>

        <g className="lift-indicator">
          <path d="M91 123v-42m0 0-10 12m10-12 10 12" />
          <path d="M468 125V83m0 0-10 12m10-12 10 12" />
        </g>

        <g className="layer-labels">
          <text x="75" y="158">SKIN SURFACE</text>
          <text x="75" y="208">DERMIS</text>
          <text x="75" y="379">COLLAGEN MATRIX</text>
        </g>
      </svg>

      <div className="mechanism-steps" aria-hidden="true">
        <div className="mechanism-step mechanism-step-one">
          <span>01</span>
          <p><strong>Placement</strong><small>PLLA particles are injected</small></p>
        </div>
        <div className="mechanism-step mechanism-step-two">
          <span>02</span>
          <p><strong>Stimulation</strong><small>Collagen response begins</small></p>
        </div>
        <div className="mechanism-step mechanism-step-three">
          <span>03</span>
          <p><strong>Rebuilding</strong><small>Structure develops gradually</small></p>
        </div>
      </div>
      <p className="mechanism-note">Illustrative mechanism · Individual response varies</p>
    </div>
  );
}

function SectionHeading({ eyebrow, title, body, align = "left" }) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {body ? <p className="section-intro">{body}</p> : null}
    </div>
  );
}

function SchemaMarkup({ pageUrl, profile }) {
  const origin = new URL("/", pageUrl).href.replace(/\/$/, "");
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Sculptra Treatment | Collagen Biostimulator | Riva Clinic",
        description:
          "Evidence-led information about Sculptra as a collagen-stimulating alternative to immediate dermal filler, including volume restoration, vascular-occlusion risk and consultation.",
        inLanguage: "en-IN",
        ...treatmentEvidence(profile),
        about: { "@id": `${pageUrl}#procedure` },
        publisher: { "@id": `${origin}/#clinic` },
      },
      {
        "@type": ["MedicalClinic", "Organization"],
        "@id": `${origin}/#clinic`,
        areaServed: localAreaSchema,
        name: clinic.name,
        telephone: clinic.phoneE164,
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
        name: "Sculptra treatment",
        alternateName: "Injectable poly-L-lactic acid (PLLA-SCA) treatment",
        procedureType: "PercutaneousProcedure",
        bodyLocation: "Face",
        howPerformed:
          "Sculptra is injected by a trained medical professional in a planned series of sessions after clinical assessment.",
        preparation:
          "A clinician reviews medical history, treatment goals, medicines, contraindications and the intended treatment area.",
        followup:
          "Follow the treating clinician's aftercare instructions and attend planned review appointments.",
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq-schema`,
        mainEntity: [...faqs, ...(profile?.faqs || [])].map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${origin}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Treatments",
            item: `${origin}/treatments`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Sculptra",
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return <script type="application/ld+json">{JSON.stringify(graph)}</script>;
}

function App({ pageUrl, treatment, profile, related = [] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", goal: "General consultation" });

  const bookingHref = APPOINTMENT_URL;

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth > 820) setMenuOpen(false);
    };
    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = [
      "Hello Riva Clinic, I would like to request a Sculptra consultation.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Primary goal: ${form.goal}`,
    ].join("\n");
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="sculptra-page">
      <SchemaMarkup pageUrl={pageUrl} profile={profile} />
      <SiteHeader
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        bookingHref={bookingHref}
      />
      <main id="main-content">
        <section className="hero section" id="top">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="approval-chip">
                <ShieldCheck size={16} aria-hidden="true" />
                <span>US FDA-approved injectable PLLA treatment</span>
              </div>
              <p className="eyebrow">Collagen biostimulation at Riva</p>
              <h1 className="sculptra-title">
                Sculptra<sup>®</sup>
              </h1>
              <p className="hero-statement">
                Looking beyond fillers?
                <span>Rebuild volume gradually.</span>
              </p>
              <p className="hero-lede">
                Sculptra is a collagen-stimulating injectable considered by patients seeking gradual
                facial volume restoration instead of immediate gel-based dermal filler.
              </p>
              <div className="hero-actions">
                <a className="button button-primary riva-button riva-button-primary" href="#consultation">
                  Request a consultation
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a className="text-link" href="#treatment">
                  Understand the treatment
                  <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
              <p className="microcopy">
                Vascular occlusion is rare but possible with Sculptra and dermal fillers. No facial
                injectable is risk-free.
              </p>
              <figure className="product-branding">
                <img
                  src="/sculptra-product.webp"
                  alt="Sculptra box and injectable PLLA vial by Galderma"
                  width="768"
                  height="512"
                />
                <figcaption>
                  Original Sculptra® PLLA-SCA product
                  <small>Packaging may vary by market and batch.</small>
                </figcaption>
              </figure>
            </div>
            <HeroVisual />
          </div>
          <div className="container fact-rail" aria-label="Key Sculptra treatment facts">
            {quickFacts.map((fact) => (
              <div className="fact" key={fact.label}>
                <strong>{fact.value}</strong>
                <div>
                  <span>{fact.label}</span>
                  <small>{fact.note}</small>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section answer-section" id="treatment">
          <div className="container answer-grid">
            <SectionHeading
              eyebrow="The short answer"
              title="What is Sculptra?"
            />
            <div className="answer-copy">
              <p className="lead-answer">
                Sculptra is an injectable poly-L-lactic acid treatment that stimulates collagen
                production over time. It can provide gradual volume restoration for suitable
                patients, but it is not an instant or like-for-like replacement for dermal filler.
              </p>
              <div className="answer-details">
                <p>
                  In the United States, Sculptra is FDA approved for correction of fine lines and
                  wrinkles in the cheek region, shallow-to-deep nasolabial fold contour deficiencies
                  and other facial wrinkles in people with healthy immune systems.
                </p>
                <p>
                  A dermatologist-led assessment determines whether the treatment, anatomical area
                  and expected timeline are appropriate for you.
                </p>
              </div>
              <a
                className="source-link"
                href={sources[0].href}
                target="_blank"
                rel="noreferrer"
              >
                View the FDA approval record
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="section filler-intent-section" aria-labelledby="filler-alternative-title">
          <div className="container filler-intent-grid">
            <div>
              <p className="eyebrow">For patients comparing injectables</p>
              <h2 id="filler-alternative-title">Is Sculptra an alternative to facial fillers?</h2>
            </div>
            <div className="filler-intent-copy">
              <p className="lead-answer">
                It can be an alternative when the goal is progressive facial volume restoration
                through collagen stimulation rather than immediate volume from a hyaluronic acid gel.
              </p>
              <p>
                Sculptra and dermal fillers are not interchangeable. Filler may be preferred for
                precise, immediate contouring; Sculptra may suit broader, gradual structural support.
                A dermatologist should choose the product, treatment plane and technique only after
                assessing facial anatomy and the area being treated.
              </p>
              <div className="risk-answer">
                <ShieldCheck size={24} aria-hidden="true" />
                <div>
                  <h3>What about vascular occlusion?</h3>
                  <p>
                    Sculptra is sometimes perceived as safer because it does not behave like an
                    immediate volumising HA gel. However, accidental intravascular injection can
                    still cause vascular occlusion and serious injury. Available evidence does not
                    support a universal “safer than filler” claim.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section treatment-path" aria-labelledby="how-title">
          <div className="container">
            <SectionHeading
              eyebrow="The treatment path"
              title="Designed to unfold gradually"
              body="Each stage prioritises anatomical assessment, conservative planning and measurable follow-up."
            />
            <ol className="timeline-grid" aria-label="Sculptra treatment steps">
              {timeline.map((item) => (
                <li className="timeline-card" key={item.step}>
                  <span className="step-number">{item.step}</span>
                  <div className="step-line" aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section results-section" id="results">
          <div className="container results-grid">
            <div className="results-panel">
              <p className="eyebrow">Results & expectations</p>
              <h2>A slower reveal is the point.</h2>
              <p>
                Sculptra is selected when the goal is progressive improvement rather than obvious
                overnight volume. Most clinical-study participants saw results as early as one month.
              </p>
              <div className="result-marker">
                <div className="marker-ring">
                  <strong>24</strong>
                  <span>months</span>
                </div>
                <p>
                  Clinical studies reported sustained results for up to two years. Individual results
                  may differ.
                </p>
              </div>
            </div>
            <div className="expectation-list">
              <article>
                <span>EARLY</span>
                <div>
                  <h3>Initial swelling settles</h3>
                  <p>Temporary post-injection fullness is not the final result.</p>
                </div>
              </article>
              <article>
                <span>1+ MO</span>
                <div>
                  <h3>Progressive change appears</h3>
                  <p>Improvement may become visible as the collagen response develops.</p>
                </div>
              </article>
              <article>
                <span>REVIEW</span>
                <div>
                  <h3>Sessions are adjusted</h3>
                  <p>Your clinician evaluates response before proceeding with the plan.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section comparison-section" aria-labelledby="comparison-title">
          <div className="container">
            <SectionHeading
              eyebrow="Treatment comparison"
              title="Sculptra vs hyaluronic acid filler"
              body="Both are injectable volumising options, but one stimulates gradual collagen formation while the other places immediate gel volume."
            />
            <div className="comparison-wrap" role="region" aria-label="Sculptra and hyaluronic acid filler comparison" tabIndex="0">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Decision point</th>
                    <th scope="col">Sculptra</th>
                    <th scope="col">HA filler</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.property}>
                      <th scope="row">{row.property}</th>
                      <td>{row.sculptra}</td>
                      <td>{row.ha}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="table-note">
              This is a general comparison, not a treatment recommendation. Product, technique and
              patient factors materially affect outcomes and risks. The table does not establish
              that one injectable is universally safer.
            </p>
          </div>
        </section>

        <section className="section safety-section" id="safety">
          <div className="container safety-grid">
            <div>
              <SectionHeading
                eyebrow="Essential safety"
                title="Medical assessment is not optional."
                body="Sculptra is a prescription medical device and should be administered only by an appropriately trained healthcare professional."
              />
              <div className="safety-source">
                <ShieldCheck size={22} aria-hidden="true" />
                <p>Content aligned with current US FDA Instructions for Use as of 29 July 2026.</p>
              </div>
            </div>
            <div className="safety-cards">
              <article>
                <CircleAlert size={21} aria-hidden="true" />
                <div>
                  <h3>Do not use when contraindicated</h3>
                  <p>
                    Not for people with severe allergies to product components, or a history of
                    keloid formation or hypertrophic scarring. Active sores, infection or inflammation
                    at the intended site must first be controlled.
                  </p>
                </div>
              </article>
              <article>
                <CircleAlert size={21} aria-hidden="true" />
                <div>
                  <h3>Know the common reactions</h3>
                  <p>
                    Swelling, tenderness, redness, pain, bruising, bleeding, itching and lumps may
                    occur. Delayed nodules or granulomas have been reported.
                  </p>
                </div>
              </article>
              <article className="serious-risk">
                <CircleAlert size={21} aria-hidden="true" />
                <div>
                  <h3>Rare complications can be serious</h3>
                  <p>
                    Unintended injection into a blood vessel can cause vision impairment, blindness,
                    stroke or permanent scarring. Seek urgent medical help for unusual pain, vision
                    changes, whitening of the skin or neurological symptoms after treatment.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section candidate-section" aria-labelledby="candidate-title">
          <div className="container candidate-grid">
            <div>
              <p className="eyebrow">Clinical fit</p>
              <h2 id="candidate-title">The right question is not “Can I get it?”</h2>
              <p className="candidate-emphasis">It is “Is this the right treatment for my anatomy, goals and risk profile?”</p>
            </div>
            <div className="criteria-list">
              {[
                "You prefer progressive, natural-looking change over immediate correction.",
                "Your concern matches an appropriate facial indication and treatment plane.",
                "You understand that a series of appointments may be required.",
                "You can follow aftercare and attend planned clinical reviews.",
              ].map((item) => (
                <div key={item}>
                  <Check size={18} aria-hidden="true" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container faq-grid">
            <div className="faq-heading-wrap">
              <SectionHeading
                eyebrow="Frequently asked"
                title="Clear answers before a consultation"
                body="These answers are educational and do not replace an individual medical assessment."
              />
              <a className="text-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                Ask Riva on WhatsApp
                <MessageCircle size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="accordion">
              {faqs.map((item, index) => {
                const expanded = activeFaq === index;
                return (
                  <article className={expanded ? "faq-item is-open" : "faq-item"} key={item.question}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={`faq-panel-${index}`}
                        onClick={() => setActiveFaq(expanded ? -1 : index)}
                      >
                        <span>{item.question}</span>
                        <ChevronDown size={19} aria-hidden="true" />
                      </button>
                    </h3>
                    <div
                      className="faq-answer"
                      id={`faq-panel-${index}`}
                      hidden={!expanded}
                    >
                      <p>{item.answer}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section source-section" aria-labelledby="sources-title">
          <div className="container source-grid">
            <div>
              <p className="eyebrow">Evidence & provenance</p>
              <h2 id="sources-title">Primary sources used for this guide</h2>
            </div>
            <ol className="source-list">
              {sources.map((source, index) => (
                <li key={source.href}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <a href={source.href} target="_blank" rel="noreferrer">
                    {source.label}
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section consultation-section" id="consultation">
          <div className="container consultation-grid">
            <div className="consultation-copy">
              <p className="eyebrow">Consultation at Riva</p>
              <h2>Build the plan before choosing the treatment.</h2>
              <p>
                Request an assessment to discuss facial anatomy, goals, alternatives, expected
                sessions, safety and a written cost plan.
              </p>
              <a className="phone-link" href={`tel:${clinic.phoneE164}`}>
                <Phone size={18} aria-hidden="true" />
                {clinic.phoneDisplay}
              </a>
            </div>
            <form className="consultation-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  required
                />
              </div>
              <div className="form-row">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  required
                />
              </div>
              <div className="form-row">
                <label htmlFor="goal">Primary goal</label>
                <select
                  id="goal"
                  name="goal"
                  value={form.goal}
                  onChange={(event) => setForm({ ...form, goal: event.target.value })}
                >
                  <option>General consultation</option>
                  <option>Cheek lines and skin quality</option>
                  <option>Nasolabial folds</option>
                  <option>Compare Sculptra with other treatments</option>
                </select>
              </div>
              <button className="button button-primary button-full riva-button riva-button-primary" type="submit">
                Continue on WhatsApp
                <MessageCircle size={18} aria-hidden="true" />
              </button>
              <p className="form-note">
                This opens WhatsApp with your details pre-filled. Do not include sensitive medical
                information; discuss it directly with the clinician.
              </p>
            </form>
          </div>
        </section>
      <SpecialistTreatmentContext treatment={treatment} profile={profile} related={related}/>
      </main>

      <SiteFooter
        bookingHref="#consultation"
        evidenceNote="Educational content only. No medical advice or guaranteed outcomes. Sculptra® is a registered trademark of its respective owner. Evidence checked: 29 July 2026."
      />

      <FloatingWhatsApp topic={treatment.label} className="floating-whatsapp" />
    </div>
  );
}

export default App;
