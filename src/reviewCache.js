export const REVIEW_CACHE_KEY = 'riva-reviews-v1';
export const REVIEW_FRESH_MS = 6 * 60 * 60 * 1000;
export const REVIEW_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
export function usableReviewCache(value, now = Date.now()) {
  if (!value || value.version !== 1 || !Number.isFinite(value.fetchedAt) || value.fetchedAt > now || now-value.fetchedAt > REVIEW_MAX_AGE_MS || !Array.isArray(value.reviews) || !value.reviews.length || value.reviews.length > 12) return null;
  if (value.rating !== null && (typeof value.rating !== 'number' || value.rating < 1 || value.rating > 5)) return null;
  if (value.count !== null && (!Number.isInteger(value.count) || value.count < 1)) return null;
  for (const item of value.reviews) {
    if (!item || typeof item.id !== 'string' || typeof item.name !== 'string' || !item.name || (item.date !== null && (typeof item.date !== 'string' || !Number.isFinite(Date.parse(item.date))))) return null;
    if (typeof item.name !== 'string' || item.name.length > 100 || typeof item.text !== 'string' || item.text.length > 5000 || !Number.isInteger(item.rating) || item.rating < 1 || item.rating > 5) return null;
    try { const url = new URL(item.url); if (url.protocol !== 'https:' || url.hostname !== 'www.google.com' || !url.pathname.startsWith('/maps/')) return null; } catch { return null; }
  }
  return value;
}
export function readReviewCache(storage, now = Date.now()) {
  try { const text = storage.getItem(REVIEW_CACHE_KEY); return text && text.length <= 100000 ? usableReviewCache(JSON.parse(text),now) : null; }
  catch { return null; }
}
