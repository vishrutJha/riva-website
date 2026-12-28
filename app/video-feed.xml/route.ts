import { renderVideoFeed } from '../../src/videoDiscovery.js';
export function GET() {
  return new Response(renderVideoFeed(), {headers:{'Content-Type':'application/rss+xml; charset=utf-8','Cache-Control':'public, max-age=300, must-revalidate'}});
}
