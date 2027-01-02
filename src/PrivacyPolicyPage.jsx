'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SiteHeader, SiteFooter, APPOINTMENT_URL } from './SiteChrome.jsx';

export default function PrivacyPolicyPage() {
  const [menuOpen,setMenuOpen] = useState(false);
  return <div className="contact-page">
    <a className="clinic-skip" href="#privacy-main">Skip to main content</a>
    <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} bookingHref={APPOINTMENT_URL}/>
    <main id="privacy-main" className="site-chrome-shell" style={{paddingBlock:'clamp(36px,6vw,80px)'}}>
      <article className="privacy-notice" style={{maxWidth:'760px',margin:'0 auto',lineHeight:1.65}}>
        <style>{`.privacy-notice h1{font-size:clamp(2.25rem,5vw,3.5rem);line-height:1.12;margin:0.45em 0 0.5em}.privacy-notice h2{font-size:clamp(1.25rem,2.6vw,1.65rem);line-height:1.3;margin:1.4em 0 0.5em}.privacy-notice p{margin:0 0 1em}`}</style>
        <p>Riva Skin, Hair and Aesthetics</p>
        <h1>Privacy Policy</h1>
        <p>This notice explains how Riva handles website enquiries and the confidentiality of patient records. Our approach is guided by India’s Digital Personal Data Protection Act, 2023, and applicable healthcare recordkeeping and confidentiality requirements, as they apply.</p>
        <h2>When you send an enquiry</h2><p>The form asks for your name, email address, enquiry topic and message. Your phone number is optional. We use these details to respond to your enquiry. Please do not include medical records, photographs or other sensitive health information in the form.</p>
        <h2>How your enquiry reaches us</h2><p>An email delivery provider processes the details you submit to send your enquiry to the clinic inbox. The website does not store submissions in its own database. That does not mean the email provider or clinic inbox immediately deletes the message.</p>
        <h2>Clinical records and confidentiality</h2><p>Patient records relating to consultations, assessments and treatment are retained for continuity of care and internal clinical recordkeeping, in accordance with applicable healthcare retention requirements. Records are kept confidential and are accessible to authorised clinic personnel for these purposes. Copies of a patient’s own records are provided on verified request to that patient or their authorised representative. Information may also be disclosed where required by applicable law.</p>
        <h2>Protecting the enquiry form</h2><p>The site temporarily uses a derived value based on your IP address to limit repeated submissions and reduce spam.</p>
        <h2>Website analytics</h2><p>This site uses Google Analytics to understand how people use its pages. Google Analytics may use cookies or similar identifiers to measure visits and interactions. You can manage cookies in your browser settings.</p>
        <h2>Links to other services</h2><p>When you contact us or request an appointment through WhatsApp, you leave this website. You can also open map and directions links to Google Maps. Review the relevant service's privacy notice before sharing information there.</p>
        <h2>Privacy questions or requests</h2><p>Email <a href="mailto:info@riva.skin">info@riva.skin</a> to ask about your personal information, request your own records, seek correction or deletion where permitted, withdraw consent where applicable, or raise a privacy concern. Requests are subject to identity verification and applicable healthcare and legal retention requirements. Please do not attach medical records to your initial request.</p>
        <p><Link href="/contact">Return to contact and enquiries</Link></p>
      </article>
    </main>
    <SiteFooter bookingHref={APPOINTMENT_URL}/>
  </div>;
}
