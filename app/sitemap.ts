import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo-data';
import { SEO_ARTICLES } from '@/lib/articles-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/machines`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blogs`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
  ];

  const articleRoutes: MetadataRoute.Sitemap = SEO_ARTICLES.map((article) => ({
    url: `${SITE_URL}/blogs/${article.id}`,
    lastModified: new Date(article.dateISO),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...articleRoutes];
}
