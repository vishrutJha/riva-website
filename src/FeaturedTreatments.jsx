'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {RivaMark} from './Brand.jsx';
import {getTreatment} from './treatmentData.js';

import {featuredTreatmentSlides as slides} from './featuredTreatmentSlides.js';

function Chevron({reverse=false}){return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={reverse?'m14 6-6 6 6 6':'m10 6 6 6-6 6'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>}
export default function FeaturedTreatments(){
  const track=useRef(null),index=useRef(0),stops=useRef([0]);
  const [active,setActive]=useState(0),[stopCount,setStopCount]=useState(1),[reduced,setReduced]=useState(false);
  useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduced(media.matches);update();media.addEventListener('change',update);return()=>media.removeEventListener('change',update)},[]);
  const updatePosition=()=>{const el=track.current;if(!el)return;let nearest=0,distance=Infinity;stops.current.forEach((left,i)=>{const d=Math.abs(left-el.scrollLeft);if(d<distance){distance=d;nearest=i}});index.current=nearest;setActive(nearest)};
  useEffect(()=>{const el=track.current;const measure=()=>{if(!el?.children.length)return;const first=el.children[0].offsetLeft;const max=Math.max(0,el.scrollWidth-el.clientWidth);stops.current=[...new Set(Array.from(el.children,card=>Math.round(Math.min(max,card.offsetLeft-first))))];setStopCount(stops.current.length);updatePosition()};measure();const observer=new ResizeObserver(measure);observer.observe(el);return()=>observer.disconnect()},[]);
  const move=(target)=>{const el=track.current;if(!el)return;const next=Math.max(0,Math.min(target,stops.current.length-1));el.scrollTo({left:stops.current[next],behavior:reduced?'instant':'smooth'});};
  return <section className="featured-treatments featured-showcase" aria-labelledby="featured-care-title" aria-roledescription="carousel">
    <div className="site-chrome-shell">
      <div className="featured-heading">
        <div><h2 id="featured-care-title">Featured treatments</h2><p className="featured-intro">Explore care for your skin and hair concerns.</p></div>
        <div className="featured-controls" aria-label="Carousel controls">
          <button type="button" onClick={()=>move(index.current-1)} disabled={active===0} aria-label="Previous featured treatment"><Chevron reverse/></button>
          <button type="button" onClick={()=>move(index.current+1)} disabled={active>=stopCount-1} aria-label="Next featured treatment"><Chevron/></button>
        </div>
      </div>
      <div className="featured-track" ref={track} onScroll={updatePosition} onKeyDown={event=>{if(event.target!==event.currentTarget)return;if(event.key==='ArrowRight'){event.preventDefault();move(index.current+1)}if(event.key==='ArrowLeft'){event.preventDefault();move(index.current-1)}}} aria-label="Featured treatment slides. Scroll horizontally to explore." tabIndex={0}>
        {slides.map((slide,i)=><article className="featured-slide" key={slide.slug||slide.href} aria-roledescription="slide" aria-label={`${i+1} of ${slides.length}: ${slide.label}`}>
          <Link href={slide.href||getTreatment(slide.slug).href} className="featured-card" data-image={slide.image} aria-label={`Explore ${slide.label}`}>
            <img src={`/featured/${slide.image}-detail-480.webp`} srcSet={`/featured/${slide.image}-detail-480.webp 480w, /featured/${slide.image}-detail-720.webp 720w`} sizes="(max-width: 580px) 88vw, (max-width: 1040px) 44vw, 400px" alt="" width="720" height="900" loading={i<3?"eager":"lazy"} fetchPriority={i<3?"auto":"low"} decoding="async"/>
            <div className="featured-brand" aria-label="Riva Skin, Hair and Aesthetics"><RivaMark/></div>
            <div className="featured-caption"><span className="featured-tag">{slide.tag}</span><h3>{slide.label}</h3><p>{slide.copy}</p><span className="featured-discover">{slide.cta||'Discover treatment'}</span></div>
          </Link>
        </article>)}
      </div>
      <div className="featured-foot">
        <div className="featured-pagination" aria-label="Choose a carousel position">{Array.from({length:stopCount},(_,i)=><button key={i} type="button" aria-label={`Show carousel position ${i+1} of ${stopCount}`} aria-current={active===i?'true':undefined} onClick={()=>move(i)}><span/></button>)}</div>
        <p className="featured-swipe-hint">Swipe to explore <span aria-hidden="true">·</span> <span aria-live="polite">{active+1} / {stopCount}</span></p>
        <p>Illustrative imagery. Suitability and results vary.</p>
      </div>
    </div>
  </section>
}
