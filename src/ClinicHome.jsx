"use client";

import { useEffect, useRef, useState } from "react";
import { localAreaSchema } from "./localAreas.js";
import ReviewFeed from "./ReviewFeed.jsx";
import PracticeInfographic from "./PracticeInfographic.jsx";
import { RivaMark } from "./Brand.jsx";
import { FollicleVisual } from "./LaserHairReduction.jsx";
import { FloatingWhatsApp, APPOINTMENT_URL, DIRECTIONS_URL, ConsultIcon, SiteFooter, SiteHeader, WHATSAPP_URL } from "./SiteChrome.jsx";

const phone = "+917259218282";
const address =
  "2nd Floor, Shop 18, Hennur Cross, Hennur Main Road, Lakshmi Ramaiah Layout, Bengaluru 560043";

const treatmentGroups = [
  {
    number: "01",
    title: "Clinical dermatology",
    text: "Dermatologist-led evaluation and treatment planning for acne, pigmentation, melasma, eczema, psoriasis, vitiligo, infections and other skin concerns.",
    tags: ["Acne", "Pigmentation", "Melasma", "Skin growths"],
    tone: "clinical",
    href: "/treatments/clinical-dermatology",
  },
  {
    number: "02",
    title: "Hair & scalp",
    text: "Diagnosis-led care for hair fall, pattern hair loss, dandruff and alopecia, with procedural options selected after clinical assessment.",
    tags: ["PRP", "GFC", "Hair fall", "Scalp care"],
    tone: "hair",
    href: "/treatments/hair-scalp",
  },
  {
    number: "03",
    title: "Lasers & devices",
    text: "Technology-assisted treatments for unwanted hair, pigmentation, scars, texture and selected aesthetic concerns.",
    tags: ["Laser hair reduction", "Q-switch", "Resurfacing", "Beard shaping"],
    tone: "laser",
    href: "/treatments/lasers-devices",
  },
  {
    number: "04",
    title: "Aesthetic dermatology",
    text: "Personalised plans for facial ageing, skin quality and contour, with transparent discussion of alternatives, limitations and risk.",
    tags: ["Sculptra", "Fillers", "Skin boosters", "Chemical peels"],
    tone: "aesthetic",
    href: "/treatments/aesthetic-dermatology",
  },
];

const concernRoutes = {
  "Acne": "acne-treatment",
  "Pigmentation": "pigmentation-treatment",
  "Melasma": "melasma-treatment",
  "Skin growths": "wart-corn-skin-tag-and-mole-removal",
  "PRP": "prp-hair-treatment",
  "GFC": "gfc-hair-treatment",
  "Hair fall": "hair-fall-consultation",
  "Scalp care": "hair-scalp",
  "Laser hair reduction": "laser-hair-reduction",
  "Q-switch": "pigmentation-laser-treatment",
  "Resurfacing": "acne-scar-resurfacing",
  "Beard shaping": "laser-beard-shaping",
  "Sculptra": "sculptra",
  "Fillers": "dermal-fillers",
  "Skin boosters": "skin-boosters-and-profhilo",
  "Chemical peels": "chemical-peels"
};

const credentials = [
  "MBBS - Kempegowda Institute of Medical Sciences",
  "MD DVL - Bangalore Medical College and Research Institute",
  "DNB - Dermatology",
  "MRCP SCE Dermatology - Royal College of Physicians, UK",
];

function Arrow({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LivingSkinBackground() {
  return (
    <svg
      className="living-skin"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="skinCellGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffdd9d" stopOpacity=".38" />
          <stop offset=".62" stopColor="#d99a25" stopOpacity=".09" />
          <stop offset="1" stopColor="#d99a25" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="skinMembrane" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eebd71" stopOpacity=".17" />
          <stop offset=".52" stopColor="#d87961" stopOpacity=".1" />
          <stop offset="1" stopColor="#a7635d" stopOpacity=".04" />
        </linearGradient>
        <filter id="skinSoftGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      <g className="skin-membranes">
        <path d="M-80 185C205 75 338 268 617 172S1064 64 1292 184s319 29 403-12v267c-223 62-362-49-572 10s-405 71-612-19S121 469-80 531Z" />
        <path d="M-40 562c225-134 432-45 596 57s386 84 575-17 374-72 541 51v290H-40Z" />
      </g>

      <g className="skin-fibres">
        <path d="M-30 344c228-140 396 91 617-5s359-132 558-19 337 50 509-18" />
        <path d="M-20 467c183 126 342-55 533 33s385 86 570-10 361-44 550 42" />
        <path d="M92 740c94-152 201-142 291-7s203 132 307-2 220-127 323 5 219 119 331-11" />
      </g>

      <g className="skin-cells">
        {[
          [190, 214, 80], [458, 352, 55], [731, 185, 92], [1025, 344, 68],
          [1341, 190, 74], [276, 650, 66], [635, 690, 86], [967, 610, 52],
          [1266, 699, 96], [1492, 474, 64],
        ].map(([cx, cy, r], index) => (
          <g key={`${cx}-${cy}`} className={`skin-cell skin-cell-${(index % 3) + 1}`}>
            <circle cx={cx} cy={cy} r={r} fill="url(#skinCellGlow)" />
            <circle cx={cx} cy={cy} r={Math.max(4, r * .09)} />
          </g>
        ))}
      </g>

      <g className="skin-capillaries">
        <path d="M-10 800c186-15 200-151 356-150 124 1 151 109 267 101 107-8 124-115 240-113 141 3 152 145 286 144 139-1 154-126 287-121 86 4 134 59 203 74" />
        <path d="M340 650c25-68 5-123-55-159m328 260c21-74 71-117 147-132m379 163c-18-74 11-135 81-181" />
      </g>
    </svg>
  );
}

function HomeSchema({ pageUrl }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalClinic", "LocalBusiness"],
        "@id": `${pageUrl}#clinic`,
        name: "Riva Skin, Hair and Aesthetics",
        url: pageUrl,
        telephone: phone,
        email: "info@riva.skin",
        medicalSpecialty: "Dermatology",
        areaServed: localAreaSchema,
        address: {
          "@type": "PostalAddress",
          streetAddress: "2nd Floor, Shop 18, Hennur Cross, Hennur Main Road, Lakshmi Ramaiah Layout",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          postalCode: "560043",
          addressCountry: "IN",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
            opens: "11:00",
            closes: "19:30",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Friday", "Saturday"],
            opens: "11:00",
            closes: "20:00",
          },
        ],
        founder: { "@id": `${pageUrl}#doctor` },
      },
      {
        "@type": "Physician",
        "@id": `${pageUrl}#doctor`,
        name: "Dr Priyanka K",
        medicalSpecialty: "Dermatology",
        worksFor: { "@id": `${pageUrl}#clinic` },
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "Bangalore Medical College and Research Institute" },
          { "@type": "Organization", name: "Royal College of Physicians, United Kingdom" },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${pageUrl}#website`,
        name: "Riva Skin, Hair and Aesthetics",
        url: pageUrl,
        inLanguage: "en-IN",
        publisher: { "@id": `${pageUrl}#clinic` },
      },
    ],
  };

  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
}

export default function ClinicHome({ pageUrl }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loadReviews, setLoadReviews] = useState(false);
  const reviewsRef = useRef(null);
  const bookingUrl = APPOINTMENT_URL;

  useEffect(() => {
    const reviews = reviewsRef.current;
    if (!reviews) return undefined;

    if (!("IntersectionObserver" in window)) {
      setLoadReviews(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setLoadReviews(true);
        observer.disconnect();
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(reviews);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="clinic-home">
      <HomeSchema pageUrl={pageUrl} />
      <a className="clinic-skip" href="#clinic-main">Skip to main content</a>

      <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} bookingHref={bookingUrl} />

      <main id="clinic-main">
        <section className="clinic-hero">
          <LivingSkinBackground />
          <div className="clinic-shell clinic-hero-grid">
            <div className="clinic-hero-copy">

              <h1>
                Skin, hair &amp; aesthetic care.
                <span>Personalised to you.</span>
              </h1>
              <p className="clinic-hero-intro">
                Dermatologist-led care for acne, pigmentation, hair fall, scars and skin ageing.
                Dr Priyanka K helps you understand your options and choose a plan that fits
                your concerns and routine.
              </p>
              <div className="clinic-actions">
                <a className="clinic-button clinic-button-gold riva-button riva-button-primary" href={bookingUrl} target="_blank" rel="noreferrer">
                  Book appointment
                </a>
                <a className="clinic-text-link" href="#treatments">
                  Explore treatments
                </a>
              </div>
              <div className="clinic-trust-row" aria-label="Clinic highlights">
                <div><strong>MD · DNB · MRCP SCE</strong><span>Dermatologist-led care</span></div>
                <div><strong>Hennur, Bengaluru</strong><span>Appointment-based clinic</span></div>
              </div>
            </div>
            <div className="clinic-hero-portrait">
              <div className="clinic-portrait-frame">
                <picture>
                  <source media="(max-width: 580px)" srcSet="/riva-doctor-mobile.webp" type="image/webp" />
                  <img
                    src="/riva-doctor.jpg"
                    alt="Dr Priyanka K, dermatologist and founder of Riva Skin Clinic"
                    width="980"
                    height="980"
                    fetchPriority="high"
                    decoding="async"
                    sizes="(max-width: 580px) 280px, (max-width: 820px) 360px, 42vw"
                  />
                </picture>
                <div className="clinic-portrait-label">
                  <span>Founder & Chief Dermatologist</span>
                  <strong>Dr Priyanka K</strong>
                </div>
              </div>
              <RivaMark className="clinic-hero-watermark" title="Riva brand mark" />
            </div>
          </div>
        </section>

        <section className="clinic-intro" aria-labelledby="clinic-intro-title">
          <div className="clinic-shell clinic-intro-grid">
            <div className="clinic-intro-copy">
              <h2 id="clinic-intro-title">Start with the concern. Choose the treatment second.</h2>
              <p>
                Riva Skin, Hair and Aesthetics provides clinical and cosmetic dermatology from Hennur
                in Bengaluru. Every plan begins with the patient’s concern, relevant history and a
                clinical assessment — not a pre-selected procedure.
              </p>
            </div>
          </div>
        </section>

        <section className="clinic-treatments" id="treatments" aria-labelledby="treatments-title">
          <div className="clinic-shell">
            <div className="clinic-section-head">
              <div>
                <h2 id="treatments-title">Explore treatments at Riva.</h2>
              </div>
              <p>
                Choose a concern below, or browse our treatment categories. Suitability and procedure
                selection are confirmed during consultation.
              </p>
            </div>
            <nav className="clinic-concern-links" aria-label="Find care by concern">
              <a href="/treatments/acne-treatment">Acne</a>
              <a href="/treatments/acne-scar-treatment">Acne scars</a>
              <a href="/treatments/pigmentation-treatment">Pigmentation</a>
              <a href="/treatments/hair-fall-consultation">Hair fall</a>
              <a href="/treatments/laser-hair-reduction">Unwanted hair</a>
            </nav>
            <div className="clinic-treatment-grid">
              {treatmentGroups.map((group) => (
                <article className={`clinic-treatment-card ${group.tone}`} key={group.title}>
                  <PracticeInfographic type={group.tone} />
                  <h3>{group.title}</h3>
                  <p>{group.text}</p>
                  <ul aria-label={`${group.title} examples`}>
                    {group.tags.map((tag) => <li key={tag}><a href={`/treatments/${concernRoutes[tag]}`}>{tag}</a></li>)}
                  </ul>
                  <a href={group.href}>Explore {group.title} <Arrow size={16} /></a>
                </article>
              ))}
            </div>
            <div className="clinic-all-treatments-link">
              <a className="riva-button riva-button-secondary" href="/treatments">
                View all treatments at Riva <Arrow size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="clinic-feature clinic-consultation" aria-labelledby="feature-title">
          <div className="clinic-shell clinic-feature-grid">
            <div className="clinic-consultation-intro">
              <h2 id="feature-title">A clear plan, from your first visit.</h2>
              <p>Understand your options before deciding on a treatment.</p>
            </div>
            <div className="clinic-feature-copy">
              <dl className="clinic-consultation-steps">
                <div>
                  <dt>Understand your concern</dt>
                  <dd>Discuss your symptoms, history, current routine and what you want to change.</dd>
                </div>
                <div>
                  <dt>Discuss your options</dt>
                  <dd>Review suitable medical or procedural care, expected benefits, limitations and risks.</dd>
                </div>
                <div>
                  <dt>Plan around your routine</dt>
                  <dd>Ask about sessions, recovery time, aftercare and costs before you commit.</dd>
                </div>
              </dl>
              <a className="clinic-button clinic-button-dark riva-button riva-button-secondary" href={bookingUrl} target="_blank" rel="noreferrer">
                Book a consultation
              </a>
            </div>
          </div>
        </section>

        <section className="clinic-feature clinic-feature-laser" aria-labelledby="laser-feature-title">
          <div className="clinic-shell clinic-feature-grid clinic-feature-grid-reverse">
            <div className="clinic-feature-copy">
              <h2 id="laser-feature-title">Considering laser hair reduction?</h2>
              <p>
                Explore Riva’s guide to Reveal laser technology, treatment areas, session planning,
                safety considerations and current multi-session package offers.
              </p>
              <a className="clinic-button clinic-button-dark riva-button riva-button-secondary" href="/treatments/laser-hair-reduction">
                Explore Laser Hair Reduction <Arrow />
              </a>
            </div>
            <div className="clinic-feature-image clinic-feature-laser-art">
              <FollicleVisual />
            </div>
          </div>
        </section>

        <section className="clinic-doctor" id="doctor" aria-labelledby="doctor-title">
          <div className="clinic-shell clinic-doctor-grid">
            <div className="clinic-doctor-copy">
              <h2 id="doctor-title">Dr Priyanka K</h2>
              <p className="clinic-doctor-lede">
                Founder and Chief Dermatologist with clinical research experience and specialist
                qualifications from institutions in India and the United Kingdom.
              </p>
              <p>
                Her work spans clinical dermatology, pigmentary disorders, acne, procedural
                dermatology, lasers and evidence-led aesthetic care.
              </p>
              <a className="clinic-text-link" href="/dermatologist-in-bangalore">
                View Dr Priyanka’s profile <Arrow />
              </a>
            </div>
            <ol className="clinic-credentials">
              {credentials.map((credential, index) => (
                <li key={credential}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{credential}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section ref={reviewsRef} className="clinic-reviews" aria-labelledby="reviews-title">
          <div className="clinic-shell">
            <div className="clinic-section-head clinic-reviews-head">
              <div>
                <h2 id="reviews-title">What patients say about Riva.</h2>
              </div>
              <p>Patient feedback from Google, with cached copies that refresh periodically.</p>
            </div>
            <ReviewFeed enabled={loadReviews} />
          </div>
        </section>

        <section className="clinic-visit" id="clinic-contact" aria-labelledby="visit-title">
          <div className="clinic-shell clinic-visit-grid">
            <div className="clinic-visit-heading">
              <h2 id="visit-title">Your consultation starts here.</h2>
            </div>
            <div className="clinic-contact-card">
              <div>
                <span>Address</span>
                <p>{address}</p>
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions <Arrow size={15} />
                </a>
              </div>
              <div>
                <span>Hours</span>
                <p>Mon-Thu, 11:00 AM-7:30 PM<br />Fri-Sat, 11:00 AM-8:00 PM<br />Sunday closed</p>
              </div>
              <div>
                <span>Contact</span>
                <p><a href={`tel:${phone}`}>+91 72592 18282</a><br /><a href="mailto:info@riva.skin">info@riva.skin</a></p>
              </div>
              <a className="clinic-button clinic-button-gold clinic-button-full riva-button riva-button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                WhatsApp the clinic
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter bookingHref={bookingUrl} />

      <FloatingWhatsApp topic="skin, hair and aesthetic care" className="clinic-floating-contact" />
    </div>
  );
}
