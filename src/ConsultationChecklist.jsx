'use client';
import {useEffect,useRef,useState} from 'react';
const steps=[
 ['Discuss your concern','Share your symptoms, history and goals.'],
 ['Understand your options','Review suitability, expected results, risks and cost.'],
 ['Plan your treatment','Discuss sessions, recovery and aftercare.'],
];
export default function ConsultationChecklist(){
 const root=useRef(null);const [revealed,setRevealed]=useState(false);
 useEffect(()=>{if(!('IntersectionObserver' in window)){setRevealed(true);return;}const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setRevealed(true);observer.disconnect()}},{threshold:.3});observer.observe(root.current);return()=>observer.disconnect()},[]);
 return <ol ref={root} className={`consultation-checklist${revealed?' is-revealed':''}`} aria-label="What to expect at your consultation">{steps.map(([title,text],i)=><li key={title} style={{'--step-delay':`${i*240}ms`}}><span className="consultation-check" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="14.5"/><path d="m9 16 5 5 9-10"/></svg></span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
}
