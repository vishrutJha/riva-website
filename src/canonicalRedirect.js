import { LEGACY_PUBLIC_HOSTS, SITE_ORIGIN } from './siteOrigin.js';
import { resolveTreatmentAlias } from './treatmentAliases.js';

// Do not redirect arbitrary preview hosts or POST patient data across origins.
export function getCanonicalHostRedirect(request) {
  if (!['GET', 'HEAD'].includes(request.method)) return null;
  const url = new URL(request.url);
  if (!LEGACY_PUBLIC_HOSTS.includes(url.hostname)) return null;
  if (url.pathname.startsWith('/api/')) return null;
  const destination = new URL(SITE_ORIGIN);
  destination.pathname = resolveTreatmentAlias(url.pathname) || url.pathname;
  destination.search = url.search;
  return new Response(null, {
    status: 301,
    headers: { Location: destination.href, 'Cache-Control': 'public, max-age=3600' },
  });
}
