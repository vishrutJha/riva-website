"use client";

import { useState } from "react";
import FeaturedTreatments from './FeaturedTreatments.jsx';
import Link from "next/link";
import { FloatingWhatsApp, APPOINTMENT_URL, ArrowIcon, ConsultIcon, SiteFooter, SiteHeader, WHATSAPP_URL } from "./SiteChrome.jsx";
import { treatmentCategories } from "./treatmentData.js";
import { categoryGuides } from "./treatmentCategoriesContent.js";
import { keywordAliases } from "./treatmentAliases.js";
import { TreatmentProvenance } from "./TreatmentGuideParts.jsx";

function TreatmentSchema({ category, pageUrl }) {
  const groups = category ? [category] : treatmentCategories;
  const treatments = groups.flatMap((group) => group.treatments);
  const guide = categoryGuides[category?.slug || "all"];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": category ? "MedicalWebPage" : "CollectionPage",
        "@id": `${pageUrl}#page`,
        name: category ? `${category.title} treatments at Riva Skin Clinic` : "Skin, hair and aesthetic treatments at Riva Skin Clinic",
        url: pageUrl,
        description: guide.answer,
        inLanguage: "en-IN",
        dateModified: "2026-11-22",
        publisher: { "@id": "https://skintreatments.rivaskinclinic.com/#clinic" },
        mainEntity: { "@id": `${pageUrl}#treatments` },
      },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://skintreatments.rivaskinclinic.com/" },
        { "@type": "ListItem", position: 2, name: "Treatments", item: "https://skintreatments.rivaskinclinic.com/treatments" },
        ...(category ? [{ "@type": "ListItem", position: 3, name: category.title, item: pageUrl }] : [])
      ] },
      { "@type": "FAQPage", "@id": `${pageUrl}#questions`, mainEntity: guide.faqs.map(f => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#treatments`,
        numberOfItems: treatments.length,
        itemListElement: treatments.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          description: item.description,
          ...(item.href ? { url: new URL(item.href, pageUrl).href } : {}),
        })),
      },
    ],
  };
  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
}

export default function TreatmentOverview({ category, pageUrl }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const bookingHref = APPOINTMENT_URL;
  const sourceGroups = category ? [category] : treatmentCategories;
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const normalizedQuery = normalize(query);
  const guide = categoryGuides[category?.slug || "all"];
  const visibleGroups = sourceGroups
    .map((group) => ({
      ...group,
      treatments: normalizedQuery
        ? group.treatments.filter((item) => { const aliases = Object.entries(keywordAliases).filter(([,slug]) => slug === item.slug).map(([alias]) => alias).join(" "); const text = normalize(`${item.label} ${item.description} ${aliases}`); return normalizedQuery.split(" ").every(word => text.includes(word)); })
        : group.treatments,
    }))
    .filter((group) => group.treatments.length > 0);
  const treatmentCount = sourceGroups.reduce((total, group) => total + group.treatments.length, 0);

  return (
    <div className="treatment-overview-page">
      <TreatmentSchema category={category} pageUrl={pageUrl} />
      <a className="clinic-skip" href="#treatment-main">Skip to main content</a>
      <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} bookingHref={bookingHref} />

      <main id="treatment-main">
        <section className="treatment-overview-hero">
          <div className="site-chrome-shell treatment-overview-hero-grid">
            <div>

              <h1>{category?.title || "Every treatment at Riva, explained."}</h1>
              <p>
                {category?.summary || "Browse concise explanations of Riva’s clinical skin, hair, laser, aesthetic and cosmetic treatments. Consultation confirms diagnosis, suitability and the final plan."}
              </p>
              <a className="riva-button riva-button-primary" href={bookingHref} target="_blank" rel="noreferrer">
                Book appointment
              </a>
            </div>
            <div className="treatment-overview-principle">
              <span>Riva treatment principle</span>
              <strong>Assess first.<br />Treat second.</strong>
              <p>{treatmentCount} treatment and procedure options, organised around the concern rather than a pre-selected package.</p>
            </div>
          </div>
        </section>

        {!category && <FeaturedTreatments />}
        <section className="treatment-directory-intro"><div className="site-chrome-shell"><p className="treatment-answer">{guide.answer}</p><ol className="treatment-selection-steps">{guide.decisions.map(text=><li key={text}>{text}</li>)}</ol></div></section>
        {!category && (
          <nav className="treatment-directory-nav" aria-label="Treatment categories">
            <div className="site-chrome-shell">
              {treatmentCategories.map((group) => (
                <a href={`#${group.slug}`} key={group.slug}><span>{group.eyebrow}</span>{group.title}</a>
              ))}
            </div>
          </nav>
        )}

        <section className="treatment-directory" aria-label={category ? `${category.title} treatments` : "All treatments at Riva"}>
          <div className="site-chrome-shell">
            <div className="treatment-directory-tools">
              <div>

                <h2>{category ? `Explore ${category.title.toLowerCase()}` : "Find a treatment or concern"}</h2>
              </div>
              <label className="treatment-search">
                <span>Search treatments</span>
                <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} aria-controls="directory-results" placeholder="Try acne, hair fall, laser…" />
              </label>
            </div>

            <p className="treatment-search-status" role="status" aria-live="polite">{normalizedQuery ? `${visibleGroups.reduce((n,g)=>n+g.treatments.length,0)} matching treatments for “${query}”` : `${treatmentCount} treatments`}</p>
            <div className="treatment-directory-groups" id="directory-results">
              {visibleGroups.map((group) => (
                <section className="treatment-directory-group" id={group.slug} key={group.slug} aria-labelledby={`${group.slug}-title`}>
                  {!normalizedQuery && <header>
                    <div><h2 id={`${group.slug}-title`}>{group.title}</h2>{!category && <Link className="treatment-category-link" href={`/treatments/${group.slug}`}>Browse {group.title.toLowerCase()} guides</Link>}</div>
                    <p>{group.summary}</p>
                  </header>}
                  <div className="treatment-directory-grid">
                    {group.treatments.map((item) => (
                      <article className="treatment-directory-item" key={item.label}>
                        <h3>{item.label}</h3>
                        <p>{item.description}</p>
                        {item.href ? <Link href={item.href} prefetch={false}>Read {item.label.toLowerCase()} guide</Link> : <a href={bookingHref} target="_blank" rel="noreferrer">Ask about suitability <ArrowIcon /></a>}
                      </article>
                    ))}
                  </div>
                </section>
              ))}
              {visibleGroups.length === 0 && <p className="treatment-empty">No treatment matches “{query}”. Try a concern such as acne, pigmentation, hair fall or ageing.</p>}
            </div>
          </div>
        </section>
        <section className="treatment-detail-section treatment-detail-faq" aria-labelledby="directory-questions"><div className="site-chrome-shell treatment-detail-split"><div><h2 id="directory-questions">Questions before choosing care.</h2></div><div className="treatment-detail-faq-list">{guide.faqs.map(f=><details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div></div></section>
        <div className="site-chrome-shell"><TreatmentProvenance/></div>
      </main>

      <SiteFooter bookingHref={bookingHref} />
      <FloatingWhatsApp topic={category ? category.title : "skin, hair and aesthetic treatments"} />
    </div>
  );
}
