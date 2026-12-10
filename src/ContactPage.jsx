'use client';
import {useEffect, useRef, useState} from 'react';
import Link from 'next/link';
import {FloatingWhatsApp, APPOINTMENT_URL, SiteHeader, SiteFooter, WHATSAPP_URL} from './SiteChrome.jsx';

const topics = ['Skin consultation', 'Hair consultation', 'Laser treatments', 'Aesthetic treatments', 'Appointments and other questions'];

function ShowcaseVideo() {
  const video = useRef(null);
  useEffect(()=>{
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const element = video.current;
    const sync = () => {
      if (reduced.matches || document.hidden || window.navigator.connection?.saveData) element?.pause();
      else element?.play().catch(()=>{});
    };
    sync();
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return ()=>{reduced.removeEventListener('change', sync);document.removeEventListener('visibilitychange', sync);};
  },[]);
  return <video ref={video} className="contact-showcase" muted loop playsInline preload="metadata" poster="/contact/riva-showcase-poster.jpg" aria-hidden="true">
    <source src="/contact/riva-showcase-loop.mp4" type="video/mp4" />
  </video>;
}

export default function ContactPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  const [count, setCount] = useState(0);
  const feedback = useRef(null);
  const submitting = useRef(false);
  useEffect(()=>{if(status==='success'||status==='error') feedback.current?.focus();},[status]);
  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    const form = event.currentTarget;
    const values = new FormData(form);
    setStatus('sending');setError('');
    try {
      const response = await fetch('/api/enquiries', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(values),consent:values.get('consent') === 'on'}),signal:AbortSignal.timeout(20000)});
      const result = await response.json();
      if(!response.ok || !result.ok) throw new Error(result.error || 'Unable to send your enquiry. Please call the clinic.');
      setReference(result.reference);setStatus('success');form.reset();setCount(0);
    } catch(error) {
      setError(error.name === 'TimeoutError' ? 'Delivery is taking longer than expected. Please call or email the clinic before submitting again.' : error.message || 'Unable to send your enquiry. Please call or email the clinic.');setStatus('error');
    } finally {submitting.current=false;}
  }
  return <div className="contact-page">
    <a className="clinic-skip" href="#contact-main">Skip to main content</a>
    <SiteHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} bookingHref={APPOINTMENT_URL} />
    <main id="contact-main">
      <section className="contact-hero">
        <ShowcaseVideo />
        <div className="contact-hero-shade" />
        <div className="site-chrome-shell contact-hero-content">
          <p className="riva-eyebrow">CONTACT RIVA · HENNUR, BENGALURU</p>
          <h1>Good care starts<br />with a conversation.</h1>
          <p>Ask about a treatment, plan your first visit, or let us know how we can help with your skin and hair care.</p>
          <div className="contact-hero-actions"><a className="riva-button riva-button-primary" href="#enquiry">Send an enquiry</a><a className="contact-call" href="tel:+917259218282">+91 72592 18282</a></div>
        </div>
        <div className="contact-hero-caption">SKIN. HAIR. AESTHETICS.</div>
      </section>
      <section className="contact-enquiry site-chrome-shell" id="enquiry" aria-labelledby="enquiry-title">
        <div className="contact-intro">
          <p className="riva-eyebrow">WE’RE HERE TO HELP</p>
          <h2 id="enquiry-title">Tell us what<br />you have in mind.</h2>
          <p>Share a brief enquiry and the clinic team will get back to you during opening hours.</p>
          <div className="contact-direct"><span>Prefer to speak to us?</span><a href="tel:+919110238353">+91 91102 38353</a><a href="mailto:info@riva.skin">info@riva.skin</a><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">Chat on WhatsApp</a></div>
          <p className="contact-small">For a confirmed consultation time, <a href={APPOINTMENT_URL} target="_blank" rel="noreferrer">book an appointment</a>. An enquiry does not reserve an appointment.</p>
        </div>
        <div className="contact-form-panel">
          {status==='success' ? <div className="contact-success" role="status" tabIndex={-1} ref={feedback}>
            <span className="contact-success-mark" aria-hidden="true">✓</span><h3>Thank you for reaching out.</h3><p>Your enquiry has been submitted. The clinic team will contact you using the details you provided.</p><p className="contact-small">Reference: {reference}</p><button className="riva-button riva-button-primary" onClick={()=>setStatus('idle')}>Send another enquiry</button>
          </div> : <form onSubmit={submit} aria-label="Contact Riva enquiry form" aria-busy={status==='sending'}>
            <p className="contact-form-note">Fields marked * are required.</p>
            <div className="contact-form-grid">
              <label>Full name *<input name="name" autoComplete="name" minLength={2} maxLength={100} required placeholder="Your name" /></label>
              <label>Email address *<input name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com" /></label>
              <label>Phone number <span className="contact-optional">(optional)</span><input name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={25} placeholder="+91" /></label>
              <label>Enquiry topic *<select name="subject" defaultValue="" required><option value="" disabled>Choose a topic</option>{topics.map(topic=><option key={topic}>{topic}</option>)}</select></label>
            </div>
            <label className="contact-message">Your enquiry *<textarea name="message" rows={5} minLength={10} maxLength={1500} required aria-describedby="enquiry-help enquiry-count" placeholder="Tell us which treatment or appointment you’re interested in." onChange={e=>setCount(e.target.value.length)} /></label>
            <div className="contact-message-help"><p id="enquiry-help">Keep it brief. Please don’t include medical records, photographs or sensitive health information.</p><span id="enquiry-count">{count}/1,500</span></div>
            <div className="contact-honey" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <label className="contact-consent"><input type="checkbox" name="consent" required /><span>I agree that Riva may use these details to contact me about this enquiry. *</span></label>
            <p className="contact-privacy">Your enquiry is emailed to the clinic using FormSubmit. <a href="https://formsubmit.co/privacy.pdf" target="_blank" rel="noreferrer">FormSubmit privacy</a> · <a href="https://www.rivaskinclinic.com/privacy-policy" target="_blank" rel="noreferrer">Riva privacy policy</a></p>
            {status==='error' && <div className="contact-error" ref={feedback} role="alert" tabIndex={-1}><strong>Your enquiry was not confirmed.</strong><p>{error}</p></div>}
            <button className="riva-button riva-button-primary contact-submit" type="submit" disabled={status==='sending'}>{status==='sending'?'Sending enquiry…':'Send enquiry'}</button>
            <p className="contact-small">For urgent medical concerns, seek medical care directly.</p>
            <noscript><p>Please enable JavaScript to use this form, or email <a href="mailto:info@riva.skin">info@riva.skin</a>.</p></noscript>
          </form>}
        </div>
      </section>
      <section className="contact-location" aria-labelledby="contact-location-title"><div className="site-chrome-shell contact-location-grid">
        <img src="/contact/riva-clinic.jpg" alt="Riva Skin, Hair and Aesthetics clinic interior" loading="lazy" width="900" height="900" />
        <div><p className="riva-eyebrow">COME SAY HELLO</p><h2 id="contact-location-title">Visit us in Hennur.</h2><address>Second Floor, #18, next to Hennur Gate<br />Hennur Main Road, Lakshmi Ramaiah Layout<br />HBR Layout 4th Block, Hennur Gardens<br />Bengaluru, Karnataka 560043</address><dl><dt>Monday–Thursday</dt><dd>11:00 AM–7:30 PM</dd><dt>Friday–Saturday</dt><dd>11:00 AM–8:00 PM</dd><dt>Sunday</dt><dd>Closed</dd></dl><Link href="/visit" className="riva-button riva-button-primary">View map and directions</Link></div>
      </div></section>
    </main>
    <FloatingWhatsApp topic="an enquiry or appointment at Riva" /><SiteFooter bookingHref={APPOINTMENT_URL} />
  </div>;
}
