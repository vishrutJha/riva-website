"use client";

import NearbyAreas from "./NearbyAreas.jsx";
import { useState } from "react";
import { FloatingWhatsApp, APPOINTMENT_URL, ArrowIcon, ClinicMap, ConsultIcon, SiteFooter, SiteHeader, WHATSAPP_URL } from "./SiteChrome.jsx";

export default function VisitPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="visit-page">
      <a className="clinic-skip" href="#visit-main">Skip to main content</a>
      <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} bookingHref={APPOINTMENT_URL} />
      <main id="visit-main">
        <section className="visit-hero">
          <div className="site-chrome-shell visit-grid">
            <div>
              <p className="riva-eyebrow">Visit Riva</p>
              <h1>Plan your consultation.</h1>
              <p>Riva is an appointment-based dermatology clinic in Hennur, Bengaluru. Contact the clinic before travelling to confirm doctor availability and your appointment time.</p>
              <div className="visit-actions">
                <a className="riva-button riva-button-primary" href={APPOINTMENT_URL} target="_blank" rel="noreferrer">Book appointment <ArrowIcon /></a>
                <a className="riva-button riva-button-secondary" href="tel:+917259218282">Call the clinic</a>
                <a className="riva-button riva-button-secondary" href="/contact">Send an enquiry</a>
              </div>
            </div>
            <div className="visit-details">
              <div><span>Address</span><p>Second Floor, #18, next to Hennur Gate, Hennur Main Road, HBR Layout 4th Block, Bengaluru 560043</p></div>
              <div><span>Hours</span><p>Monday-Thursday: 11:00 AM-7:30 PM<br />Friday-Saturday: 11:00 AM-8:00 PM<br />Sunday closed</p></div>
              <div><span>Contact</span><p><a href="tel:+917259218282">+91 72592 18282</a><br /><a href="mailto:info@riva.skin">info@riva.skin</a></p></div>
            </div>
          </div>
        </section>
        <ClinicMap className="visit-map" />
        <NearbyAreas />
      </main>
      <SiteFooter bookingHref={APPOINTMENT_URL} />
      <FloatingWhatsApp topic="visiting the Hennur clinic and booking a consultation" />
    </div>
  );
}
