"use client";

import { SITE_ORIGIN } from "./siteOrigin.js";

import Link from "next/link";
import { PRIVACY_POLICY_PATH } from "./privacyPolicyPath.js";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import SiteSearch from "./SiteSearch.jsx";
import { BrandLockup } from "./Brand.jsx";
import { TreatmentMenu, ExploreMenu, GroupedFooterNavigation, NavigationChevron } from "./NavigationGroups.jsx";
import { treatmentNavigationGroups } from "./navigationGroups.js";
import { nextHeaderFloatingState } from "./headerScrollState.js";

export { APPOINTMENT_URL } from "./appointmentLinks.js";
export const DIRECTIONS_URL = "https://www.google.com/maps/dir/?api=1&destination=13.031171%2C77.6353213&travelmode=driving&dir_action=navigate";
export const WHATSAPP_URL = "https://api.whatsapp.com/send/?phone=917259218282&text&type=phone_number&app_absent=0";

export function ArrowIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ConsultIcon({ size = 19 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 3 2-5a8 8 0 1 1 16-2Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SiteHeader({ menuOpen, setMenuOpen, bookingHref }) {
  const menuButton = useRef(null);
  const headerRef = useRef(null);
  const treatmentsButton = useRef(null);
  const exploreButton = useRef(null);
  const [activeMenu, setActiveMenu] = useState(null);
  const [floating, setFloating] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const closeMenu = () => { setMenuOpen(false); setActiveMenu(null); setSelectedCategory(null); };

  const toggleMenu = (name) => {
    const desktop = window.matchMedia("(min-width: 1121px)").matches;
    if (activeMenu === name) { setActiveMenu(null); setSelectedCategory(null); return; }
    setActiveMenu(name);
    setSelectedCategory(name === "treatments" && desktop ? treatmentNavigationGroups[0]?.slug : null);
  };

  const chooseCategory = (slug) => {
    const desktop = window.matchMedia("(min-width: 1121px)").matches;
    setSelectedCategory(current => !desktop && current === slug ? null : slug);
  };

  useEffect(() => {
    if (!menuOpen && !activeMenu) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      if (activeMenu) {
        setActiveMenu(null);
        setSelectedCategory(null);
        (activeMenu === "treatments" ? treatmentsButton : exploreButton).current?.focus();
      } else {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) closeMenu();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen, activeMenu, setMenuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1121px)");
    const onBreakpoint = () => { setMenuOpen(false); setActiveMenu(null); setSelectedCategory(null); };
    desktop.addEventListener("change", onBreakpoint);
    return () => desktop.removeEventListener("change", onBreakpoint);
  }, [setMenuOpen]);

  useEffect(() => {
    // Only update React when crossing a threshold, not on every scroll frame.
    let current = false;
    let frame = null;
    const sync = () => {
      frame = null;
      const next = nextHeaderFloatingState(window.scrollY, current);
      if (next !== current) {
        current = next;
        setFloating(next);
      }
    };
    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pageshow", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pageshow", onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="site-chrome-header" data-floating={floating ? "true" : undefined} ref={headerRef} onBlur={event => { if (event.relatedTarget && !headerRef.current?.contains(event.relatedTarget)) closeMenu(); }}>
      <div className="site-chrome-shell site-chrome-header-inner">
        <BrandLockup href="/" theme="dark" />
        <SiteSearch onOpen={closeMenu} />
        <nav id="riva-main-navigation" className={menuOpen ? "site-chrome-nav is-open" : "site-chrome-nav"} aria-label="Main navigation">
          <div className="riva-nav-disclosure">
            <button ref={treatmentsButton} className="riva-nav-toggle" type="button" aria-expanded={activeMenu === "treatments"} aria-controls="riva-treatments-menu" onClick={() => toggleMenu("treatments")}>Treatments <NavigationChevron/></button>
            <TreatmentMenu open={activeMenu === "treatments"} selectedCategory={selectedCategory} onCategory={chooseCategory} onNavigate={closeMenu}/>
          </div>
          <div className="riva-nav-disclosure">
            <button ref={exploreButton} className="riva-nav-toggle" type="button" aria-expanded={activeMenu === "explore"} aria-controls="riva-explore-menu" onClick={() => toggleMenu("explore")}>Explore Riva <NavigationChevron/></button>
            <ExploreMenu open={activeMenu === "explore"} onNavigate={closeMenu}/>
          </div>
          <Link className="riva-nav-direct" href="/contact" onClick={closeMenu}>Contact &amp; visit</Link>
        </nav>
        <a className="site-chrome-header-book site-chrome-book riva-button riva-button-primary" href={bookingHref} target="_blank" rel="noreferrer" onClick={closeMenu} aria-label="Book appointment via WhatsApp">
          <span className="site-chrome-book-full">Book appointment</span>
          <span className="site-chrome-book-short" aria-hidden="true">Book</span>
        </a>
        <button
          ref={menuButton}
          className="site-chrome-menu"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="riva-main-navigation"
          onClick={(event) => {
            const opening = !menuOpen;
            if (opening) { setMenuOpen(true); } else { closeMenu(); }
            // Keyboard activation should lead into the newly visible navigation.
            if (opening && event.detail === 0) {
              requestAnimationFrame(() => headerRef.current?.querySelector("#riva-main-navigation button, #riva-main-navigation a")?.focus());
            }
          }}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export function ClinicMap({ className = "" }) {
  const container = useRef(null);
  const [frameSize, setFrameSize] = useState(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = container.current;
    if (!element) return undefined;
    let resizeTimer;
    const measure = () => {
      const {width, height} = element.getBoundingClientRect();
      if (width < 1 || height < 1) return;
      const next = {width:Math.round(width), height:Math.round(height)};
      setFrameSize(current => current?.width === next.width && current?.height === next.height ? current : next);
    };
    measure();
    const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measure, 150);
    }) : null;
    resize?.observe(element);
    const intersection = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {setVisible(true);intersection.disconnect();}
    }, {rootMargin:'400px'}) : null;
    if (intersection) intersection.observe(element); else setVisible(true);
    window.addEventListener('resize', measure);
    return () => {resize?.disconnect();intersection?.disconnect();window.clearTimeout(resizeTimer);window.removeEventListener('resize', measure);};
  }, []);
  return (
    <div className={`site-chrome-map ${className}`} ref={container}>
      {visible && frameSize && <iframe
        key={`${frameSize.width}-${frameSize.height}`}
        className="site-chrome-map-frame"
        title="Riva Skin Clinic location in Hennur, Bengaluru"
        src="https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s13.031171,77.6353213!6i16"
        width={frameSize.width} height={frameSize.height} tabIndex={-1} aria-hidden="true"
        referrerPolicy="no-referrer-when-downgrade"
      />}
      <a className="site-chrome-map-link" href={DIRECTIONS_URL} target="_blank" rel="noreferrer" aria-label="Navigate to Riva Skin Clinic in Google Maps (opens in a new tab)">
        <span className="site-chrome-map-caption"><strong>Find Riva in Hennur</strong><span>Tap the map for directions</span><span className="site-chrome-map-action">Start navigation</span></span>
      </a>
    </div>
  );
}

export function InstagramIcon() {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>;
}
export function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"><path d="M20.6 11.7a8.7 8.7 0 0 1-12.9 7.6L3 20.6l1.3-4.5A8.7 8.7 0 1 1 20.6 11.7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="m8.4 7.1 1.5 2.8-1.1 1.2c.7 1.5 1.8 2.6 3.4 3.3l1.1-1.1 2.8 1.5c-.1 1.5-1.2 2.1-2.4 2-4.1-.7-7.1-3.7-7.5-7.2-.1-1.2.8-2.4 2.2-2.5Z" fill="currentColor"/></svg>;
}

export function FloatingWhatsApp({ topic = "skin, hair and aesthetic care", className = "riva-floating-consult" }) {
  const pathname = usePathname() || "/";
  const pageUrl = `${SITE_ORIGIN}${pathname}`;
  const message = `Hello Riva, I would like to know more about ${topic}. Could you help me understand the options and book a consultation?\n\nPage I was viewing: ${pageUrl}`;
  const href = `https://api.whatsapp.com/send/?phone=917259218282&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`;
  return <a className={className} href={href} target="_blank" rel="noreferrer" aria-label={`Ask Riva about ${topic} on WhatsApp (opens in a new tab)`}>
    <WhatsAppIcon /><span>Know More</span>
  </a>;
}

export function SiteFooter({ bookingHref, evidenceNote }) {
  const footer = useRef(null);
  useEffect(() => {
    if (!footer.current || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      document.documentElement.toggleAttribute('data-footer-in-view', entry.isIntersecting);
    }, {rootMargin:'0px 0px 24px 0px'});
    observer.observe(footer.current);
    return () => {observer.disconnect();document.documentElement.removeAttribute('data-footer-in-view');};
  }, []);
  return (
    <footer className="site-chrome-footer" ref={footer}>
      <ClinicMap />
      <div className="site-chrome-shell site-chrome-footer-main">
        <div className="site-chrome-footer-identity">
          <BrandLockup href="/" compact theme="dark" />
          <p>Thoughtful care for skin, hair and aesthetics. Led by Dr Priyanka K in Hennur, Bengaluru.</p>
          <div className="site-chrome-socials" aria-label="Riva social media">
            <a href="https://www.instagram.com/riva.skin/" target="_blank" rel="noreferrer" aria-label="Riva on Instagram" title="Instagram"><InstagramIcon /></a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Chat with Riva on WhatsApp" title="WhatsApp"><WhatsAppIcon /></a>
          </div>

        </div>
        <div className="site-chrome-footer-column site-chrome-contact">
          <h2>Let’s talk</h2>
          <a className="site-chrome-footer-phone" href="tel:+917259218282">+91 72592 18282</a>
          <a href="tel:+919110238353">+91 91102 38353</a>
          <a href="mailto:info@riva.skin">info@riva.skin</a>
          <address>Second Floor, #18, next to Hennur Gate<br />Hennur Main Road, Lakshmi Ramaiah Layout<br />HBR Layout 4th Block, Hennur Gardens<br />Bengaluru, Karnataka 560043</address>
          <a className="site-chrome-book site-chrome-footer-book riva-button riva-button-primary" href={bookingHref} target="_blank" rel="noreferrer">Book an appointment on WhatsApp</a>
        </div>
        <GroupedFooterNavigation />
      </div>
      <div className="site-chrome-shell site-chrome-footer-bottom">
        <p>{evidenceNote || "Educational information only. Consultation is required for diagnosis and treatment."}</p>
        <div className="site-chrome-legal"><a href="https://www.rivaskinclinic.com/terms-conditions">Terms &amp; Conditions</a><a href={PRIVACY_POLICY_PATH}>Privacy Policy</a></div>
        <p>© {new Date().getFullYear()} Riva Skin, Hair and Aesthetics<br /><span>Built by Nighthack Labs</span></p>
      </div>
    </footer>
  );
}
