import { MetadataRoute } from 'next'
import { SITE, CALCULATORS } from './site-config'
export default function sitemap(): MetadataRoute.Sitemap {
    return [{ url: SITE.baseUrl, lastModified: new Date().toISOString(), changeFrequency: 'weekly', priority: 1 }, ...CALCULATORS.map((c) => ({ url: `${SITE.baseUrl}/${c.id}`, lastModified: new Date().toISOString(), changeFrequency: 'weekly' as const, priority: 0.9 }))];
}
