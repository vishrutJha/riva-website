import { SITE_ORIGIN } from "../src/siteOrigin.js";
// Email-only adapter. Add Supabase persistence here when the database is ready.
export const ENQUIRY_RECIPIENT = 'info@riva.skin';
const FORM_ORIGIN = SITE_ORIGIN;
export const ENQUIRY_SUBJECTS = ['Skin consultation', 'Hair consultation', 'Laser treatments', 'Aesthetic treatments', 'Appointments and other questions'];
const WINDOW_MS = 15 * 60 * 1000;
const attempts = new Map(); // Best-effort per-isolate throttling; no patient data stored.
const response = (status, body) => Response.json(body, {status, headers: {'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff'}});
const clean = value => typeof value === 'string' ? value.trim().replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '') : '';

export function validateEnquiry(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {error:'Please check the form and try again.'};
  const enquiry = {name:clean(data.name), email:clean(data.email), phone:clean(data.phone), subject:clean(data.subject), message:clean(data.message), consent:data.consent === true};
  if (clean(data.website)) return {error:'Unable to send this enquiry.'};
  if (enquiry.name.length < 2 || enquiry.name.length > 100 || /[\r\n]/.test(enquiry.name)) return {error:'Enter your name (2–100 characters).'};
  if (enquiry.email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(enquiry.email)) return {error:'Enter a valid email address.'};
  if (enquiry.phone && (!/^[+\d\s().-]{7,25}$/.test(enquiry.phone) || enquiry.phone.replace(/\D/g,'').length < 7)) return {error:'Enter a valid phone number or leave it blank.'};
  if (!ENQUIRY_SUBJECTS.includes(enquiry.subject)) return {error:'Choose an enquiry topic.'};
  if (enquiry.message.length < 10 || enquiry.message.length > 1500) return {error:'Write a brief enquiry (10–1,500 characters).'};
  if (!enquiry.consent) return {error:'Confirm that the clinic may contact you about this enquiry.'};
  return {enquiry};
}

export async function deliverEnquiry(enquiry, {fetcher = fetch, reference, env = {}}) {
  const apiKey = typeof env.RESEND_API_KEY === 'string' ? env.RESEND_API_KEY.trim() : '';
  const from = typeof env.RESEND_FROM === 'string' ? env.RESEND_FROM.trim() : '';
  if (apiKey || from) {
    // A partial configuration fails closed; a rejected Resend request is never
    // retried through a second provider, which could cause duplicate delivery.
    if (!apiKey || !from || /[\r\n]/.test(from)) throw new Error('Resend configuration incomplete');
    const delivery = await fetcher('https://api.resend.com/emails', {
      method:'POST',
      headers:{Authorization:`Bearer ${apiKey}`, 'Content-Type':'application/json', 'Idempotency-Key':`riva-enquiry/${reference}`},
      signal:AbortSignal.timeout(12000),
      body:JSON.stringify({
        from, to:[ENQUIRY_RECIPIENT], reply_to:enquiry.email,
        subject:`Riva website enquiry: ${enquiry.subject}`,
        text:[
          'New enquiry from the Riva website', '',
          `Name: ${enquiry.name}`, `Email: ${enquiry.email}`,
          `Phone: ${enquiry.phone || 'Not provided'}`, `Topic: ${enquiry.subject}`,
          '', enquiry.message, '',
          'Consent: Agreed to be contacted by Riva about this enquiry',
          `Reference: ${reference}`, `Submitted: ${new Date().toISOString()}`,
          `Source: ${FORM_ORIGIN}/contact`,
        ].join('\n'),
      }),
    });
    if (!delivery.ok) throw new Error(`Resend returned HTTP ${delivery.status}`);
    const result = await delivery.json();
    if (typeof result.id !== 'string' || !result.id.trim()) throw new Error('Resend did not accept enquiry');
    return;
  }
  // Keep the existing provider until both production Resend settings are added.

  const delivery = await fetcher(`https://formsubmit.co/ajax/${ENQUIRY_RECIPIENT}`, {
    method:'POST',
    headers:{'Content-Type':'application/json', Accept:'application/json', Origin:FORM_ORIGIN, Referer:`${FORM_ORIGIN}/contact`},
    signal:AbortSignal.timeout(12000),
    body:JSON.stringify({
      name:enquiry.name, email:enquiry.email, phone:enquiry.phone || 'Not provided',
      topic:enquiry.subject, message:enquiry.message,
      consent:'Agreed to be contacted by Riva about this enquiry',
      reference, submitted_at:new Date().toISOString(),
      _subject:`Riva website enquiry: ${enquiry.subject}`,
      _template:'table', _url:`${FORM_ORIGIN}/contact`,
    }),
  });
  if (!delivery.ok) throw new Error(`Email provider returned HTTP ${delivery.status}`);
  const result = await delivery.json();
  if (/activat|confirm your email/i.test(result.message || '') || (result.success !== true && result.success !== 'true')) throw new Error('Email provider did not accept enquiry');
}

export async function handleEnquiry(request, {fetcher = fetch, now = Date.now(), throttle = attempts, env = {}} = {}) {
  if (request.method !== 'POST') return new Response(null, {status:405, headers:{Allow:'POST', 'Cache-Control':'no-store'}});
  const origin = new URL(request.url).origin;
  if (request.headers.get('origin') !== origin) return response(403, {error:'Please send the enquiry from the Riva contact page.'});
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') return response(415, {error:'Unsupported form format.'});
  if (Number(request.headers.get('content-length')) > 10000) return response(413, {error:'Your enquiry is too long.'});
  let data;
  try {
    const reader = request.body?.getReader();
    if (!reader) return response(400, {error:'Please complete the enquiry form.'});
    let size = 0;
    const chunks = [];
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 10000) { await reader.cancel(); return response(413, {error:'Your enquiry is too long.'}); }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size); let offset = 0;
    for (const chunk of chunks) {bytes.set(chunk, offset); offset += chunk.length;}
    data = JSON.parse(new TextDecoder().decode(bytes));
  } catch { return response(400, {error:'Please check the form and try again.'}); }
  const {enquiry, error} = validateEnquiry(data);
  if (error) return response(400, {error});
  for (const [key, value] of throttle) if (now - value.start > WINDOW_MS) throttle.delete(key);
  const address = request.headers.get('cf-connecting-ip') || 'unknown';
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(address));
  const key = [...new Uint8Array(digest)].map(v=>v.toString(16).padStart(2,'0')).join('');
  const current = throttle.get(key) || {start:now, count:0};
  if (current.count >= 5 || (!throttle.has(key) && throttle.size >= 10000)) return response(429, {error:'Too many attempts. Please wait 15 minutes, or call the clinic.'});
  throttle.set(key, {...current, count:current.count + 1});
  const reference = crypto.randomUUID();
  try {
    await deliverEnquiry(enquiry, {fetcher, reference, env});
    return response(200, {ok:true, reference});
  } catch (error) {
    console.warn('Enquiry email delivery failed:', error.name);
    // Never log enquiry contents or claim success when delivery was rejected.
    return response(502, {error:'We could not send your enquiry. Your details have not been saved here. Please call +91 72592 18282 or email info@riva.skin.'});
  }
}
