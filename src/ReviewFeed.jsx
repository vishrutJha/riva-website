"use client";

import { useEffect, useState } from "react";
import { readReviewCache, usableReviewCache, REVIEW_CACHE_KEY, REVIEW_FRESH_MS } from './reviewCache.js';

const GOOGLE_LISTING = "https://www.google.com/maps/place/?q=place_id:ChIJj3TGg_UXrjsRvERj6DYclgg";
let memoryCache = null;
let pending = null;
function loadReviews() {
  if (!pending) pending = fetch('/api/reviews',{signal:AbortSignal.timeout(8000)})
    .then(async response => {
      if (!response.ok) throw new Error('Reviews unavailable');
      const data = usableReviewCache(await response.json());
      if (!data) throw new Error('Invalid review data');
      memoryCache = data;
      try { window.localStorage.setItem(REVIEW_CACHE_KEY,JSON.stringify(data)); } catch { /* Storage is optional. */ }
      return data;
    }).finally(()=>{pending=null;});
  return pending;
}

function ReviewText({ text }) {
  const [expanded,setExpanded] = useState(false);
  const long = text.length > 240;
  return <div className="clinic-review-body"><p>{long && !expanded ? `${text.slice(0,240).trimEnd()}…` : text}</p>{long && <button className="clinic-review-expand" type="button" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded ? 'Show less' : 'Read full review'}</button>}</div>;
}

export default function ReviewFeed({ enabled }) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('waiting');
  useEffect(() => {
    let cached = usableReviewCache(memoryCache);
    try { cached = cached || readReviewCache(window.localStorage); } catch { /* Private browsing may block storage. */ }
    if (cached) { memoryCache=cached;setData(cached);setStatus('ready'); }
  }, []);
  useEffect(() => {
    if (!enabled) return undefined;
    let disposed = false;
    let cached = usableReviewCache(memoryCache);
    try { cached = cached || readReviewCache(window.localStorage); } catch { /* Storage is optional. */ }
    if (cached) { setData(cached);setStatus('ready'); }
    if (cached && Date.now()-cached.fetchedAt < REVIEW_FRESH_MS) return undefined;
    if (!cached) setStatus('loading');
    loadReviews().then(value=>{if(!disposed){setData(value);setStatus('ready');}})
      .catch(()=>{if(!disposed && !cached)setStatus('unavailable');});
    return () => {disposed=true;};
  }, [enabled]);

  return <div className={`clinic-review-feed is-${status}`}>
    {!data && <p className="clinic-reviews-status" role="status">{status==='unavailable' ? 'Reviews are temporarily unavailable. You can view them on Google Maps.' : enabled ? 'Loading patient reviews…' : 'Patient reviews load as you approach this section.'}</p>}
    {data && <div className="clinic-cached-reviews" aria-label="Google reviews for Riva Skin Clinic">
      <div className="clinic-reviews-summary"><strong>Google reviews</strong>{data.rating && <span>{data.rating.toFixed(1)} out of 5{data.count ? ` · ${data.count} reviews` : ''}</span>}</div>
      <div className="clinic-review-cards">{data.reviews.slice(0,6).map((review,index)=><article className="clinic-review-card" key={`${review.id}-${index}`}>
        <div className="clinic-review-author"><span className="clinic-review-avatar" aria-hidden="true">{review.name.slice(0,1)}</span><div><h3>{review.name}</h3>{review.date && <time dateTime={review.date}>{new Intl.DateTimeFormat('en-GB',{month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(review.date))}</time>}</div></div>
        <span className="clinic-review-stars" role="img" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}<span aria-hidden="true">{'☆'.repeat(5-review.rating)}</span></span>
        {review.text ? <ReviewText text={review.text} /> : <p className="clinic-review-rating-only">Rating only; no written review.</p>}
        <a href={review.url} target="_blank" rel="noreferrer">Read on Google</a>
      </article>)}</div>
      <p className="clinic-reviews-attribution">Google reviews via <a href="https://www.sociablekit.com/" target="_blank" rel="noreferrer">SociableKIT</a>. Cached copies refresh periodically.</p>
    </div>}
    <a className="riva-button riva-button-secondary clinic-reviews-source" href={GOOGLE_LISTING} target="_blank" rel="noreferrer">View Riva on Google Maps</a>
  </div>;
}
