'use client';
import {useEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {searchSite} from './siteSearch.js';

export function SearchIcon(){return <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7"/><path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>;}
function CloseIcon(){return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>;}

export default function SiteSearch({onOpen}) {
  const dialog=useRef(null), input=useRef(null), trigger=useRef(null), links=useRef([]);
  const [mounted,setMounted]=useState(false),[open,setOpen]=useState(false),[query,setQuery]=useState(''),[kind,setKind]=useState('all'),[index,setIndex]=useState(null),[error,setError]=useState(false);
  const results=index?searchSite(index,query,kind):[];
  useEffect(()=>setMounted(true),[]);
  const close=()=>{dialog.current?.close();setOpen(false);};
  useEffect(()=>{
    const shortcut=event=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();setOpen(true);onOpen?.();}};
    document.addEventListener('keydown',shortcut);return()=>document.removeEventListener('keydown',shortcut);
  },[onOpen]);
  useEffect(()=>{
    if(!open||!mounted)return undefined;
    const element=dialog.current;const oldOverflow=document.body.style.overflow;
    element.showModal();document.body.style.overflow='hidden';
    const viewport=window.visualViewport;
    const sizeDialog=()=>{element.style.setProperty('--search-viewport-height',`${viewport?.height || window.innerHeight}px`);element.style.setProperty('--search-viewport-top',`${viewport?.offsetTop || 0}px`);};
    sizeDialog();viewport?.addEventListener('resize',sizeDialog);viewport?.addEventListener('scroll',sizeDialog);
    input.current?.focus({preventScroll:true});
    if(!index)Promise.all([import('./siteSearchIndex.json'),import('./videoRegistry.js')]).then(([pages,videos])=>setIndex([...pages.default,...videos.getVideoSearchEntries()])).catch(()=>setError(true));
    return()=>{viewport?.removeEventListener('resize',sizeDialog);viewport?.removeEventListener('scroll',sizeDialog);document.body.style.overflow=oldOverflow;if(element.open)element.close();trigger.current?.focus();};
  },[open,mounted]);
  const openSearch=()=>{setQuery('');setKind('all');setOpen(true);onOpen?.();};
  return <>
    <button className="site-search-trigger" type="button" ref={trigger} onClick={openSearch} aria-label="Search Riva pages and treatments" aria-haspopup="dialog"><SearchIcon/><span>Search treatments…</span><kbd>⌘ K</kbd></button>
    {mounted&&createPortal(<dialog ref={dialog} className="site-search-dialog" aria-labelledby="site-search-title" onCancel={()=>setOpen(false)} onPointerDown={event=>{if(event.target===dialog.current){const r=dialog.current.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom){event.preventDefault();close();}}}}>
      <div className="site-search-heading"><div><p>RIVA · SKIN, HAIR & AESTHETICS</p><h2 id="site-search-title">Find the care you’re looking for.</h2></div><button type="button" className="site-search-close" onClick={close} aria-label="Close search"><CloseIcon/></button></div>
      <div className="site-search-input-wrap"><SearchIcon/><input ref={input} type="search" value={query} maxLength={160} onChange={event=>setQuery(event.target.value)} placeholder="Try acne scars, hair fall or clinic hours" aria-label="Search pages and treatments" autoComplete="off" aria-controls="site-search-results" onKeyDown={event=>{if(event.key==='ArrowDown'&&links.current[0]){event.preventDefault();links.current[0].focus();}if(event.key==='Enter'&&results[0]){event.preventDefault();links.current[0]?.click();}}}/>{query&&<button type="button" onClick={()=>{setQuery('');input.current?.focus();}} aria-label="Clear search"><CloseIcon/></button>}</div>
      <div className="site-search-filters" aria-label="Filter search results">{[['all','All'],['treatment','Treatments'],['page','Pages & clinic'],['video','Videos']].map(([value,label])=><button key={value} type="button" aria-pressed={kind===value} onClick={()=>setKind(value)}>{label}</button>)}</div>
      <div className="site-search-results" id="site-search-results">
        <p className="site-search-count" role="status" aria-live="polite">{!index?(error?'Search could not load.':'Loading search…'):query?`${results.length}${results.length===12?' top':''} ${results.length===1?'result':'results'} for “${query}”`:'Popular searches'}</p>
        {!index&&error&&<p className="site-search-empty">Please <a href="/treatments" onClick={close}>browse all treatments</a> or <a href="/contact" onClick={close}>contact the clinic</a>.</p>}
        {index&&results.length===0&&<div className="site-search-empty"><h3>No matching pages yet.</h3><p>Try a broader term such as “skin”, “hair” or “laser”. You can also <a href="/treatments" onClick={close}>browse the treatment directory</a>.</p></div>}
        {results.map((item,i)=><a key={item.href} className="site-search-result" href={item.href} ref={element=>{links.current[i]=element;}} onClick={close} onKeyDown={event=>{if(event.key==='ArrowDown'){event.preventDefault();links.current[(i+1)%results.length]?.focus();}if(event.key==='ArrowUp'){event.preventDefault();if(i===0)input.current?.focus();else links.current[i-1]?.focus();}}}><span className="site-search-result-type">{item.kind==='treatment'?'Treatment guide':item.kind==='video'?'Video':item.category}</span><h3>{item.title}</h3><p>{item.description}</p><span className="site-search-result-category">{item.kind==='treatment'||item.kind==='video'?item.category:'Clinic information'}</span></a>)}
      </div>
      <div className="site-search-bottom"><span>Search Riva treatment guides, clinic pages and videos</span><span>Esc to close</span></div>
    </dialog>,document.body)}
  </>;
}
