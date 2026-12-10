import type { MetadataRoute } from 'next';
import { getSitemapEntries } from '../src/sitemapData.js';

export default function sitemap(): MetadataRoute.Sitemap {
  return getSitemapEntries();
}
