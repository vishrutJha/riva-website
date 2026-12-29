"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  treatmentNavigationGroups, clinicNavigationLinks,
  videoHubLink, recentVideoLinks, footerNavigationGroups,
} from "./navigationGroups.js";

export function NavigationChevron({ direction = "down" }) {
  return <svg className={`riva-navigation-chevron is-${direction}`} viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="m7 10 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function NavigationLinks({ links, onNavigate }) {
  return <ul className="riva-navigation-links">{links.map(link => <li key={link.href}><Link href={link.href} onClick={onNavigate}>{link.label}</Link></li>)}</ul>;
}

export function TreatmentMenu({ open, selectedCategory, onCategory, onNavigate }) {
  return <div id="riva-treatments-menu" className="riva-nav-panel riva-treatment-menu" hidden={!open}>
    <div className="riva-nav-panel-heading"><div><h2>Explore treatment options</h2><p>Choose a concern or browse by treatment category.</p></div><Link className="riva-nav-overview" href="/treatments" onClick={onNavigate}>All treatments <NavigationChevron direction="right"/></Link></div>
    <div className="riva-treatment-menu-grid" style={{"--category-count": treatmentNavigationGroups.length}}>
      {treatmentNavigationGroups.map((group, index) => {
        const selected = selectedCategory === group.slug;
        return <div key={group.slug} className="riva-treatment-menu-group">
          <button className="riva-category-toggle" style={{"--category-row": index + 1}} type="button" aria-expanded={selected} aria-controls={`riva-category-${group.slug}`} onClick={() => onCategory(group.slug)}>{group.title}<NavigationChevron direction="right"/></button>
          <section id={`riva-category-${group.slug}`} className="riva-category-panel" aria-label={group.title} hidden={!selected}>
            <div className="riva-category-heading"><h3><Link href={group.href} onClick={onNavigate}>{group.title} overview <NavigationChevron direction="right"/></Link></h3><p>{group.description}</p></div>
            <NavigationLinks links={group.links} onNavigate={onNavigate}/>
          </section>
        </div>;
      })}
    </div>
  </div>;
}

export function ExploreMenu({ open, onNavigate }) {
  return <div id="riva-explore-menu" className="riva-nav-panel riva-explore-panel" hidden={!open}>
    <div className="riva-explore-menu-grid">
      <section aria-label="Clinic information"><h2>About Riva</h2><NavigationLinks links={clinicNavigationLinks} onNavigate={onNavigate}/></section>
      <section aria-label="Patient education"><h2>Patient education</h2><Link className="riva-video-hub-link" href={videoHubLink.href} onClick={onNavigate}>{videoHubLink.label} <NavigationChevron direction="right"/></Link><p>Short explanations of common concerns and treatment options.</p><NavigationLinks links={recentVideoLinks.slice(0,3)} onNavigate={onNavigate}/></section>
    </div>
  </div>;
}

function FooterGroup({ group }) {
  const details = useRef(null);
  // Desktop columns are expanded on arrival; on small screens, accordions keep the footer compact.
  // Native details remains keyboard/touch operable without JS and every link is server rendered.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 821px)");
    const sync = () => { if (details.current) details.current.open = desktop.matches; };
    sync();
    desktop.addEventListener("change", sync);
    return () => desktop.removeEventListener("change", sync);
  }, []);
  return <details className="riva-footer-group" ref={details} open>
    <summary>{group.title}<NavigationChevron/></summary>
    <NavigationLinks links={group.links}/>
  </details>;
}

export function GroupedFooterNavigation() {
  return <nav className="riva-footer-navigation" aria-label="Explore Riva">
    <div className="riva-footer-navigation-heading"><h2>Explore Riva</h2><Link href={videoHubLink.href} className="riva-footer-video-link">{videoHubLink.label} <NavigationChevron direction="right"/></Link></div>
    <div className="riva-footer-navigation-grid">
      {footerNavigationGroups.map(group => <FooterGroup key={group.id} group={group}/>)}
    </div>
  </nav>;
}
