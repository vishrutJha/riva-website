"use client";

import { useMemo, useState } from "react";
import { FloatingWhatsApp, APPOINTMENT_URL, ArrowIcon, ConsultIcon, SiteFooter, SiteHeader, WHATSAPP_URL } from "./SiteChrome.jsx";

const whatsapp = "917259218282";

const education = [
  ["2010-2015", "MBBS", "Kempegowda Institute of Medical Sciences"],
  ["2017-2020", "MD Dermatology, Venereology and Leprosy", "Bangalore Medical College and Research Institute"],
  ["2021", "DNB Dermatology", "National Board of Examinations"],
  ["2022", "MRCP SCE Dermatology", "Royal College of Physicians, United Kingdom"],
];

const experience = [
  ["2020-2021", "Senior Resident", "Mandya Institute of Medical Sciences, Mandya"],
  ["2021-2023", "Consultant Dermatologist", "Oliva Skin and Hair Clinics"],
  ["2023-present", "Founder and Chief Dermatologist", "Riva Skin, Hair and Aesthetics"],
];

const awards = [
  "Global Education Award 2023 from the International Society of Dermatologists, presented at the World Congress of Dermatology 2023 in Singapore.",
  "President Appreciation Award at CUTICON Karnataka 2021.",
  "Prof. H. C. Mohanti Award for best research paper at the 48th National Conference, DERMACON 2020, Pune.",
  "Best Thesis Award at CUTICON Karnataka 2020.",
  "Second runner-up in the national ACSI-Dr Reddy’s Dermatosurgery Quiz at ACSICON 2019, Gurugram.",
  "First place for poster presentation at Dermatopathology CME 2018, Manipal.",
  "Third place in award-paper presentation at CUTICON Karnataka 2019.",
];

const professionalRoles = [
  "Editor-in-Chief of the IADVL Karnataka Yuvaderma e-bulletin since 2021.",
  "Assistant Editor of the fifth edition of the IADVL Textbook of Dermatology.",
  "Content creator and social-media coordinator for the IADVL Karnataka state branch from November 2020 to 2021.",
  "Faculty speaker at e-CUTICON Karnataka 2020 on professional social-media presence and clinical practice.",
  "Panelist for a discussion on pigmentary disorders at CUTICON 2021.",
  "Invited speaker at Dermazone South 2022 in Visakhapatnam.",
];

const publications = [
  "Emerging drugs for the treatment of vitiligo - Expert Opinion on Emerging Drugs, 2020.",
  "Biologic and targeted therapeutics in vitiligo - Journal of Cosmetic Dermatology, 2022.",
  "A case-control study on the role of interleukin 17 in the pathogenesis of vitiligo - Pigment International, 2022.",
  "Selective RAR agonists for acne vulgaris: a narrative review - Journal of Cosmetic Dermatology, 2020.",
  "Noninvasive diagnostic techniques of port-wine stain - Journal of Cosmetic Dermatology, 2021.",
  "Surgical treatment in hidradenitis suppurativa - Journal of Clinical Medicine, 2022.",
  "New biologics and oral drugs in moderate-to-severe psoriasis - Journal of Drugs in Dermatology, 2022.",
  "Critical incidence reporting in dermatology: a cross-sectional study of 94 cases - Journal of Dermatological Treatment, 2020.",
  "Chronic kidney disease-associated pruritus - Toxins, 2021.",
  "Itch in hidradenitis suppurativa/acne inversa: a systematic review - Journal of Clinical Medicine, 2022.",
  "Therapeutic application of machine learning in psoriasis: a PRISMA systematic review - Journal of Cosmetic Dermatology.",
  "Updated review on prognostic factors in mycosis fungoides and new skin-lymphoma trials - Journal of Cosmetic Dermatology, 2022.",
];

const faqs = [
  {
    question: "Where does Dr Priyanka practise in Bangalore?",
    answer:
      "Dr Priyanka is the Founder and Chief Dermatologist at Riva Skin, Hair and Aesthetics on Hennur Main Road, Bengaluru 560043.",
  },
  {
    question: "What are Dr Priyanka’s qualifications?",
    answer:
      "Her qualifications include MBBS, MD in Dermatology, Venereology and Leprosy, DNB Dermatology and MRCP SCE Dermatology from the Royal College of Physicians, United Kingdom.",
  },
  {
    question: "What concerns does Dr Priyanka treat?",
    answer:
      "Her practice covers clinical dermatology, acne, pigmentary disorders, hair and scalp concerns, procedural dermatology, lasers and evidence-led aesthetic care. A consultation is required for diagnosis and treatment selection.",
  },
];

function DoctorSchema({ pageUrl }) {
  const origin = new URL("/", pageUrl).href;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profile`,
        url: pageUrl,
        name: "Dr Priyanka K - Dermatologist in Bangalore",
        mainEntity: { "@id": `${pageUrl}#physician` },
        isPartOf: { "@id": `${origin}#website` },
        inLanguage: "en-IN",
      },
      {
        "@type": "Physician",
        "@id": `${pageUrl}#physician`,
        name: "Dr Priyanka K",
        image: new URL("/riva-doctor.jpg", pageUrl).href,
        jobTitle: "Founder and Chief Dermatologist",
        description:
          "Dermatologist in Hennur, Bengaluru with MBBS, MD DVL, DNB Dermatology and MRCP SCE Dermatology qualifications.",
        medicalSpecialty: "Dermatology",
        worksFor: { "@id": `${origin}#clinic` },
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "Kempegowda Institute of Medical Sciences" },
          { "@type": "CollegeOrUniversity", name: "Bangalore Medical College and Research Institute" },
          { "@type": "Organization", name: "Royal College of Physicians, United Kingdom" },
        ],
        sameAs: [
          "https://www.linkedin.com/in/priyanka-karagaiah-27144214a",
          "https://www.researchgate.net/profile/Priyanka-Karagaiah",
        ],
      },
      {
        "@type": ["MedicalClinic", "LocalBusiness"],
        "@id": `${origin}#clinic`,
        name: "Riva Skin, Hair and Aesthetics",
        url: origin,
        telephone: "+917259218282",
        email: "info@riva.skin",
        medicalSpecialty: "Dermatology",
        employee: { "@id": `${pageUrl}#physician` },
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
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Riva Clinic", item: origin },
          { "@type": "ListItem", position: 2, name: "Dr Priyanka K", item: pageUrl },
        ],
      },
    ],
  };

  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
}

export default function DoctorProfile({ pageUrl }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const bookingHref = APPOINTMENT_URL;

  return (
    <div className="doctor-page">
      <DoctorSchema pageUrl={pageUrl} />
      <a className="clinic-skip" href="#doctor-main">Skip to main content</a>
      <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} bookingHref={bookingHref} />

      <main id="doctor-main">
        <section className="doctor-hero">
          <div className="site-chrome-shell doctor-hero-grid">
            <div className="doctor-hero-copy">
              <p className="doctor-kicker">Dermatologist in Hennur, Bangalore</p>
              <h1>Dr Priyanka K</h1>
              <p className="doctor-credentials">MBBS · MD DVL · DNB Dermatology · MRCP SCE Dermatology</p>
              <p className="doctor-intro">
                Founder and Chief Dermatologist at Riva Skin, Hair and Aesthetics, with experience
                spanning clinical dermatology, pigmentary disorders, acne, procedural care, lasers,
                hair concerns and evidence-led aesthetic dermatology.
              </p>
              <div className="doctor-actions">
                <a className="clinic-button clinic-button-gold riva-button riva-button-primary" href={bookingHref} target="_blank" rel="noreferrer">
                  Book a consultation <ArrowIcon />
                </a>
                <a className="clinic-text-link" href="#qualifications">View qualifications <ArrowIcon /></a>
              </div>
            </div>
            <figure className="doctor-portrait">
              <img
                src="/riva-doctor.jpg"
                alt="Dr Priyanka K, Founder and Chief Dermatologist at Riva Skin Clinic"
                width="980"
                height="980"
                fetchPriority="high"
              />
              <figcaption>
                <span>Founder &amp; Chief Dermatologist</span>
                <strong>Riva Skin, Hair and Aesthetics</strong>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="doctor-section doctor-about" aria-labelledby="about-doctor-title">
          <div className="site-chrome-shell doctor-split">
            <div>
              <p className="doctor-index">01 - Profile</p>
              <h2 id="about-doctor-title">Clinical practice informed by research.</h2>
            </div>
            <div className="doctor-body-copy">
              <p className="doctor-lead">
                Dr Priyanka completed her postgraduate dermatology training at Bangalore Medical
                College and Research Institute. She also holds DNB Dermatology and the MRCP SCE
                Dermatology specialty certificate from the Royal College of Physicians, UK.
              </p>
              <p>
                Her career includes senior-residency experience, consultant dermatology practice
                and leadership of Riva Skin, Hair and Aesthetics. Her research portfolio covers
                vitiligo, psoriasis, acne, inflammatory skin disease, diagnostic techniques and
                emerging dermatology treatments.
              </p>
            </div>
          </div>
        </section>

        <section className="doctor-section doctor-background" id="qualifications" aria-labelledby="background-title">
          <div className="site-chrome-shell">
            <div className="doctor-section-head">
              <div>
                <p className="doctor-index">02 - Background</p>
                <h2 id="background-title">Education and clinical experience.</h2>
              </div>
              <p>Training and roles listed by Riva Clinic.</p>
            </div>
            <div className="doctor-history-grid">
              <div>
                <h3>Education</h3>
                <ol className="doctor-timeline">
                  {education.map(([year, role, institution]) => (
                    <li key={`${year}-${role}`}>
                      <span>{year}</span>
                      <div><strong>{role}</strong><p>{institution}</p></div>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3>Experience</h3>
                <ol className="doctor-timeline">
                  {experience.map(([year, role, institution]) => (
                    <li key={`${year}-${role}`}>
                      <span>{year}</span>
                      <div><strong>{role}</strong><p>{institution}</p></div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="doctor-section doctor-recognition" aria-labelledby="recognition-title">
          <div className="site-chrome-shell">
            <p className="doctor-index">03 - Recognition</p>
            <h2 id="recognition-title">Awards and professional contributions.</h2>
            <div className="doctor-recognition-grid">
              <div>
                <h3>Awards</h3>
                <ol>{awards.map((award) => <li key={award}>{award}</li>)}</ol>
              </div>
              <div>
                <h3>IADVL and academic roles</h3>
                <ol>{professionalRoles.map((role) => <li key={role}>{role}</li>)}</ol>
              </div>
            </div>
          </div>
        </section>

        <section className="doctor-section doctor-publications" aria-labelledby="publications-title">
          <div className="site-chrome-shell doctor-publication-grid">
            <div className="doctor-publication-intro">
              <p className="doctor-index">04 - Research</p>
              <h2 id="publications-title">Selected international publications.</h2>
              <p>
                Her published work spans vitiligo, acne, psoriasis, hidradenitis suppurativa,
                pruritus, diagnostic methods and machine learning in dermatology.
              </p>
              <a
                className="clinic-text-link"
                href="https://www.researchgate.net/profile/Priyanka-Karagaiah"
                target="_blank"
                rel="noreferrer"
              >
                ResearchGate <ArrowIcon />
              </a>
            </div>
            <ol className="doctor-publication-list">
              {publications.map((publication, index) => (
                <li key={publication}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{publication}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="doctor-section doctor-faq" aria-labelledby="doctor-faq-title">
          <div className="site-chrome-shell doctor-split">
            <div>
              <p className="doctor-index">05 - Patient information</p>
              <h2 id="doctor-faq-title">About consulting Dr Priyanka.</h2>
            </div>
            <div className="doctor-faq-list">
              {faqs.map((faq) => (
                <article key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="doctor-consultation" id="consultation">
          <div className="site-chrome-shell doctor-consultation-grid">
            <div>
              <p className="doctor-index">Consultation</p>
              <h2>Begin with a dermatologist-led assessment.</h2>
              <p>Riva is an appointment-based clinic in Hennur, Bengaluru.</p>
            </div>
            <div>
              <a className="clinic-button clinic-button-gold riva-button riva-button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                Contact Riva on WhatsApp <ArrowIcon />
              </a>
              <a href="tel:+917259218282">+91 72592 18282</a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter bookingHref={bookingHref} />
      <FloatingWhatsApp topic="a consultation with Dr Priyanka K" />
    </div>
  );
}
