import type { MetadataRoute } from 'next'
import { SITE, SERVICES, CITIES } from '@/lib/seo-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: SITE.url, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE.url}/services`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...SERVICES.map((s) => ({ url: `${SITE.url}/services/${s.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.9 })),
    { url: `${SITE.url}/software-house`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ...CITIES.map((c) => ({ url: `${SITE.url}/software-house/${c.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ]
}
