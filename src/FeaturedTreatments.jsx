'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {RivaMark} from './Brand.jsx';
import {getTreatment} from './treatmentData.js';

const slides=[
  {slug:'laser-hair-reduction',image:'hair',label:'Laser hair reduction',tag:'Diode · Alexandrite',copy:'Less time shaving. A personalised plan for lasting hair reduction.'},
  {slug:'acne-scar-treatment',image:'scars',label:'Acne-scar care',tag:'CO₂ laser · MNRF',copy:'A considered combination of treatments for your individual scar pattern.'},
  {slug:'hydrofacial',image:'hydro',label:'Hydrofacial',tag:'Cleanse · Exfoliate · Hydrate',copy:'A gentle refresh for surface congestion, hydration and skin comfort.'},
  {slug:'pigmentation-laser-treatment',image:'pigment',label:'Pigmentation care',tag:'Q-switch laser',copy:'Diagnosis first. Targeted care for suitable pigment concerns.'},
  {slug:'laser-tattoo-removal',image:'tattoo',label:'Tattoo removal',tag:'Q-switched precision',copy:'Gradual fading, planned around your ink, skin and treatment response.'},
  {slug:'mnrf',image:'mnrf',label:'MNRF skin renewal',tag:'Microneedle radiofrequency',copy:'Dermatologist-selected care for scars, texture and skin quality.'},
];
function Chevron({reverse=false}){return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={reverse?'m14 6-6 6 6 6':'m10 6 6 6-6 6'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>}
export default function FeaturedTreatments(){
  const track=useRef(null),region=useRef(null),index=useRef(0),stops=useRef([0]);
  const [active,setActive]=useState(0),[stopCount,setStopCount]=useState(1),[playing,setPlaying]=useState(true),[hovered,setHovered]=useState(false),[focused,setFocused]=useState(false),[inView,setInView]=useState(false),[reduced,setReduced]=useState(false);
  useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');const update=()=>{setReduced(media.matches);if(media.matches)setPlaying(false)};update();media.addEventListener('change',update);const observer=new IntersectionObserver(([entry])=>setInView(entry.isIntersecting),{threshold:.2});observer.observe(region.current);return()=>{media.removeEventListener('change',update);observer.disconnect()}},[]);
  useEffect(()=>{const el=track.current;const measure=()=>{const first=el.children[0].offsetLeft;const max=Math.max(0,el.scrollWidth-el.clientWidth);stops.current=[...new Set(Array.from(el.children,card=>Math.round(Math.min(max,card.offsetLeft-first))))];setStopCount(stops.current.length);index.current=Math.min(index.current,stops.current.length-1);setActive(index.current);};measure();const observer=new ResizeObserver(measure);observer.observe(el);return()=>observer.disconnect()},[]);
  const move=(target)=>{const el=track.current;if(!el)return;const next=(target+stops.current.length)%stops.current.length;el.scrollTo({left:stops.current[next],behavior:reduced?'instant':'smooth'});};
  useEffect(()=>{if(!playing||hovered||focused||!inView||reduced)return;const timer=window.setInterval(()=>{if(!document.hidden)move(index.current+1)},5200);return()=>window.clearInterval(timer)},[playing,hovered,focused,inView,reduced]);
  const onScroll=()=>{const el=track.current;if(!el)return;let nearest=0,distance=Infinity;stops.current.forEach((left,i)=>{const d=Math.abs(left-el.scrollLeft);if(d<distance){distance=d;nearest=i}});index.current=nearest;setActive(nearest)};
  const manualMove=(i)=>{setPlaying(false);move(i)};
  return <section ref={region} className="featured-treatments featured-showcase" aria-labelledby="featured-care-title" aria-roledescription="carousel" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget))setFocused(false)}}>
    <div className="site-chrome-shell">
      <div className="featured-heading"><div><h2 id="featured-care-title">Featured treatments</h2></div><div className="featured-controls">
        <button type="button" onClick={()=>manualMove(index.current-1)} aria-label="Previous featured treatment"><Chevron reverse/></button>
        <button className="featured-play" type="button" onClick={()=>setPlaying(value=>!value)} aria-label={playing?'Pause treatment carousel':'Play treatment carousel'} aria-pressed={playing}>{playing?<svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5 4h3v12H5zm7 0h3v12h-3z"/></svg>:<svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="m6 3 11 7-11 7z"/></svg>}</button>
        <button type="button" onClick={()=>manualMove(index.current+1)} aria-label="Next featured treatment"><Chevron/></button>
      </div></div>
      <div className="featured-track" ref={track} onScroll={onScroll} onPointerDown={()=>setPlaying(false)} onKeyDown={event=>{if(event.key==='ArrowRight'){event.preventDefault();manualMove(index.current+1)}if(event.key==='ArrowLeft'){event.preventDefault();manualMove(index.current-1)}}} aria-label="Featured treatment slides" tabIndex={0}>
        {slides.map((slide,i)=><article className="featured-slide" key={slide.slug} aria-roledescription="slide" aria-label={`${i+1} of ${slides.length}: ${slide.label}`}>
          <Link href={getTreatment(slide.slug).href} className="featured-card" aria-label={`Explore ${slide.label}`}>
            <img src={`/featured/${slide.image}-detail-480.webp`} srcSet={`/featured/${slide.image}-detail-480.webp 480w, /featured/${slide.image}-detail-720.webp 720w`} sizes="(max-width: 580px) 88vw, (max-width: 1040px) 44vw, 400px" alt="" width="720" height="900" loading="eager" fetchPriority={i<3?"auto":"low"} decoding="async"/>
            <div className="featured-brand" aria-label="Riva Skin, Hair and Aesthetics"><RivaMark/></div>
            <div className="featured-caption"><span className="featured-tag">{slide.tag}</span><h3>{slide.label}</h3><p>{slide.copy}</p><span className="featured-discover">Discover treatment</span></div>
          </Link>
        </article>)}
      </div>
      <div className="featured-foot"><div className="featured-pagination" aria-label="Choose a featured treatment">{slides.slice(0,stopCount).map((slide,i)=><button key={slide.slug} type="button" aria-label={`Show ${slide.label}`} aria-current={active===i?'true':undefined} onClick={()=>manualMove(i)}><span/></button>)}</div><p>Illustrative imagery. Suitability and results vary.</p></div>
    </div>
  </section>
}
