import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

// Keep lastModified tied to real content revisions rather than regenerating `new Date()` per request.
const LAST_SEO_UPDATE = '2026-12-25';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_SEO_UPDATE,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/farmer-services`,
      lastModified: LAST_SEO_UPDATE,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/become-a-center`,
      lastModified: LAST_SEO_UPDATE,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/partnerships`,
      lastModified: LAST_SEO_UPDATE,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/platform`,
      lastModified: LAST_SEO_UPDATE,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: LAST_SEO_UPDATE,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/team`,
      lastModified: LAST_SEO_UPDATE,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];
}
