// Only the public review fields are cached; provider settings and tokens stay out.
export const REVIEW_FEED_URL = 'https://data.accentapi.com/feed/25701879.json';
export const REVIEW_FRESH_MS = 6 * 60 * 60 * 1000;
export const REVIEW_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const inFlight = new Map();
const GOOGLE_LISTING = 'https://www.google.com/maps/place/?q=place_id:ChIJj3TGg_UXrjsRvERj6DYclgg';
const entities = {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',rsquo:'’',lsquo:'‘',rdquo:'”',ldquo:'“',ndash:'–',mdash:'—',hellip:'…'};
function plainText(value, max = 5000) {
  if (typeof value !== 'string') return '';
  return value.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<br\s*\/?\s*>|<\/p>/gi, '\n').replace(/<[^>]*>/g, '')
    .replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (match, name) => {
      if (!name.startsWith('#')) return entities[name.toLowerCase()] ?? match;
      const point = name[1].toLowerCase() === 'x' ? parseInt(name.slice(2),16) : Number(name.slice(1));
      return point > 0 && point <= 0x10ffff && !(point >= 0xd800 && point <= 0xdfff) ? String.fromCodePoint(point) : '';
    }).trim().slice(0,max);
}
function reviewLink(value) {
  try { const url = new URL(value); return url.protocol === 'https:' && url.hostname === 'www.google.com' && url.pathname.startsWith('/maps/') ? url.href : GOOGLE_LISTING; }
  catch { return GOOGLE_LISTING; }
}
export function normalizeReviews(feed, now = Date.now()) {
  if (!feed || !Array.isArray(feed.reviews)) throw new Error('Invalid review feed');
  const reviews = feed.reviews.slice(0,12).filter(item=>item && typeof item === "object").map(item => {
    const rating = Number(item.rating);
    const time = Date.parse(item.review_date_time);
    return {id:plainText(item.id,100),name:plainText(item.reviewer_name,100),rating,
      text:plainText(item.review_text_raw || item.review_text),
      date:Number.isFinite(time) ? new Date(time).toISOString() : null,
      url:reviewLink(item.reviewer_link)};
  }).filter(item => item.name && Number.isInteger(item.rating) && item.rating >= 1 && item.rating <= 5);
  if (!reviews.length) throw new Error('No usable reviews');
  const average = Number(feed.bio?.overall_star_rating), count = Number(feed.bio?.rating_count);
  return {version:1,fetchedAt:now,reviews,listing:GOOGLE_LISTING,
    rating:Number.isFinite(average) && average >= 1 && average <= 5 ? average : null,
    count:Number.isInteger(count) && count > 0 ? count : null};
}
const json = (data, status = 200) => Response.json(data, {status,headers:{
  'Cache-Control':status === 200 ? 'public, max-age=300, stale-while-revalidate=21600' : 'no-store',
  'X-Content-Type-Options':'nosniff',
}});
export async function handleReviews(request, {cache,waitUntil,fetcher=fetch,now=Date.now()} = {}) {
  if (request.method !== 'GET') return new Response(null,{status:405,headers:{Allow:'GET','Cache-Control':'no-store'}});
  const key = new Request(new URL('/api/reviews',request.url).href);
  let cached;
  try {
    const hit = await cache?.match(key);
    if (hit) { const data = await hit.json(); const age = now - data.fetchedAt;
      if (data.version === 1 && Array.isArray(data.reviews) && data.reviews.length && age >= 0 && age <= REVIEW_MAX_AGE_MS) cached=data;
    }
  } catch { /* Cache availability must not prevent delivery. */ }
  if (cached && now - cached.fetchedAt < REVIEW_FRESH_MS) return json(cached);
  const refresh = () => {
    if (inFlight.has(key.url)) return inFlight.get(key.url);
    const pending = (async () => {
      const upstream = await fetcher(REVIEW_FEED_URL,{signal:AbortSignal.timeout(5000)});
      if (!upstream.ok) throw new Error('Review feed unavailable');
      const text = await upstream.text();
      if (text.length > 1000000) throw new Error('Review feed too large');
      const data = normalizeReviews(JSON.parse(text),now);
      try { await cache?.put(key,new Response(JSON.stringify(data),{headers:{'Content-Type':'application/json','Cache-Control':'public, max-age=604800'}})); }
      catch { /* A valid upstream response can still be used without edge cache. */ }
      return data;
    })().finally(()=>inFlight.delete(key.url));
    inFlight.set(key.url,pending);
    return pending;
  };
  if (cached && waitUntil) {
    waitUntil(refresh().catch(()=>undefined));
    return json(cached);
  }
  try { return json(await refresh()); }
  catch { return cached ? json(cached) : json({error:'Reviews are temporarily unavailable.'},503); }
}
