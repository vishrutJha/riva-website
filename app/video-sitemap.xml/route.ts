import { renderVideoSitemap } from '../../src/videoDiscovery.js';
export function GET() {
  return new Response(renderVideoSitemap(), {headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=300, must-revalidate'}});
}
