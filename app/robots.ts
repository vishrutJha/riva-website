import type { MetadataRoute } from "next";
import { SITE_ORIGIN, SITEMAP_URL } from "../src/sitemapData.js";
import { VIDEO_SITEMAP_URL } from "../src/videoDiscovery.js";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot", "PerplexityBot", "Claude-SearchBot"], allow: "/" }
    ],
    sitemap: [SITEMAP_URL, VIDEO_SITEMAP_URL],
    host: SITE_ORIGIN
  };
}
