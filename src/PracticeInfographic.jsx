"use client";

import {useEffect,useId,useRef,useState} from 'react';

const captions={clinical:'Assess the skin',hair:'Understand the follicle',laser:'Focused energy',aesthetic:'Skin quality and contour'};
const descriptions={
 clinical:'Illustrative skin layers with a magnifier moving across the surface.',
 hair:'Illustrative hair shaft, follicle and surrounding scalp tissue.',
 laser:'Illustrative energy pulses aligned with a selected target beneath the skin surface.',
 aesthetic:'Illustrative facial contours with subtle markers for assessment.'
};
function SkinLayers({id}) {
 return <g className="practice-tissue">
   <path d="M28 79C65 69 88 90 123 80S184 71 218 79 282 88 332 76V145H28Z" fill={`url(#${id}-tissue)`}/>
   <path d="M28 79C65 69 88 90 123 80S184 71 218 79 282 88 332 76" fill="none" stroke="var(--graphic-ink)" strokeWidth="2"/>
   <path d="M28 98C65 88 88 109 123 99S184 90 218 98 282 107 332 95" fill="none" stroke="var(--graphic-ink)" strokeWidth="1" opacity=".22"/>
   <path d="M28 124C65 114 88 135 123 125S184 116 218 124 282 133 332 121" fill="none" stroke="var(--graphic-ink)" strokeWidth="1" opacity=".14"/>
   {[56,91,128,164,201,239,279,310].map((x,i)=><circle key={x} cx={x} cy={111+(i%3)*7} r="1.8" fill="var(--graphic-ink)" opacity=".2"/>)}
 </g>;
}
function Clinical({id}) {
 return <><SkinLayers id={id}/><path d="M53 47h42M53 47v12M265 47h42v12" className="practice-guide-line"/>
   <circle cx="180" cy="79" r="5" fill="var(--graphic-accent)"/>
   <g className="practice-magnifier"><circle cx="180" cy="64" r="29" fill="#fff" fillOpacity=".75" stroke="var(--graphic-ink)" strokeWidth="2.5"/>
     <circle cx="180" cy="64" r="21" fill="var(--graphic-accent)" fillOpacity=".09"/>
     <path d="m201 85 22 22" stroke="var(--graphic-ink)" strokeWidth="6" strokeLinecap="round"/>
     <path d="M168 67c8-6 16 5 25-1" stroke="var(--graphic-accent)" strokeWidth="2.5" fill="none"/>
     <path d="M171 49a18 18 0 0 1 13-2" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round"/>
   </g></>;
}
function Hair({id}) {
 return <><SkinLayers id={id}/>
   <path d="M164 79c-6 18-12 33-5 51 5 13 13 21 22 21s18-9 22-21c6-18-1-36-7-51" fill="#fff" fillOpacity=".65" stroke="var(--graphic-ink)" strokeWidth="1.5"/>
   <path d="M178 132c-9-29-4-43 6-62 11-21 8-38-1-51" className="practice-hair-shaft" stroke="var(--graphic-ink)" strokeWidth="6" fill="none" strokeLinecap="round"/>
   <ellipse cx="181" cy="137" rx="12" ry="13" fill="var(--graphic-accent)"/>
   <circle className="practice-follicle-ring" cx="181" cy="137" r="23" fill="none" stroke="var(--graphic-accent)" strokeWidth="1.5"/>
   <path d="M89 51h39l20 29M228 135h43" className="practice-guide-line"/>
   <circle cx="89" cy="51" r="3" fill="var(--graphic-accent)"/><circle cx="271" cy="135" r="3" fill="var(--graphic-accent)"/>
   <path d="M168 156c-12 0-24 3-33 8M193 156c12 0 24 3 33 8" className="practice-guide-line"/>
 </>;
}
function Laser({id}) {
 return <><SkinLayers id={id}/>
   <path d="M166 121c0-10 4-19 14-25 10 6 14 15 14 25a14 14 0 0 1-28 0" fill="var(--graphic-ink)" fillOpacity=".12"/>
   <circle cx="180" cy="120" r="7" fill="var(--graphic-accent)"/>
   <path d="M154 20h52l-6 18h-40Z" fill="var(--graphic-ink)"/>
   <path d="M164 38h32" stroke="var(--graphic-accent)" strokeWidth="3" strokeLinecap="round"/>
   <path d="m166 44 14 72 14-72" fill={`url(#${id}-beam)`}/>
   <path d="M180 45v69" className="practice-energy" fill="none" stroke="var(--graphic-accent)" strokeWidth="2.5" strokeDasharray="8 10"/>
   <circle className="practice-target-ring" cx="180" cy="120" r="23" fill="none" stroke="var(--graphic-accent)" strokeWidth="1.5"/>
   <path d="M112 120H83M248 120h29M83 115v10M277 115v10" className="practice-guide-line"/>
 </>;
}
function Aesthetic() {
 return <><path d="M184 20c-40 0-65 28-65 65 0 29 12 49 37 65v14h58v-23c19-6 29-20 30-41l17-7-17-23c0-28-23-50-60-50Z" fill="var(--graphic-accent)" fillOpacity=".08"/>
   <path d="M184 20c-40 0-65 28-65 65 0 29 12 49 37 65v14M184 20c37 0 60 22 60 50l17 23-17 7c-1 25-15 39-41 44v20" fill="none" stroke="var(--graphic-ink)" strokeWidth="2" strokeLinecap="round"/>
   <path d="M204 72c9-5 19-4 27 1M224 113h17" fill="none" stroke="var(--graphic-ink)" strokeWidth="2" strokeLinecap="round"/>
   <path className="practice-contour" d="M163 49c-15 12-23 32-18 52 3 15 12 26 25 33M177 56c-13 10-18 25-14 41 2 10 8 19 17 25M191 62c-9 8-12 18-9 28 2 8 6 13 12 17" fill="none" stroke="var(--graphic-accent)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="150"/>
   {[[184,43],[196,91],[186,137]].map(([x,y],i)=><g key={y}><circle cx={x} cy={y} r="3" fill="var(--graphic-accent)"/><circle className={`practice-contour-point point-${i}`} cx={x} cy={y} r="9" fill="none" stroke="var(--graphic-accent)" strokeWidth="1"/></g>)}
   <path d="M93 59h-27M277 68h22M280 118h27" className="practice-guide-line"/>
 </>;
}
export default function PracticeInfographic({type}) {
 const id=useId().replace(/:/g,'');
 const ref=useRef(null);
 const [visible,setVisible]=useState(false);
 useEffect(()=>{
   if (!ref.current || !('IntersectionObserver' in window)) return;
   const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.15});
   observer.observe(ref.current);return()=>observer.disconnect();
 },[]);
 const Scene={clinical:Clinical,hair:Hair,laser:Laser,aesthetic:Aesthetic}[type];
 return <figure className={`practice-infographic practice-infographic-${type}${visible?' is-in-view':''}`} ref={ref}>
   <svg viewBox="0 0 360 180" role="img" aria-labelledby={`${id}-title`}>
     <title id={`${id}-title`}>{descriptions[type]}</title>
     <defs>
       <linearGradient id={`${id}-tissue`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--graphic-accent)" stopOpacity=".19"/><stop offset="1" stopColor="var(--graphic-accent)" stopOpacity=".025"/></linearGradient>
       <linearGradient id={`${id}-beam`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--graphic-accent)" stopOpacity=".04"/><stop offset="1" stopColor="var(--graphic-accent)" stopOpacity=".35"/></linearGradient>
     </defs>
     <Scene id={id}/>
   </svg>
   <figcaption>{captions[type]}</figcaption>
 </figure>;
}
