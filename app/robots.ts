import type { MetadataRoute } from 'next'
import { SITE, STAGING } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  if (STAGING) return { rules: [{ userAgent: '*', disallow: '/' }] }
  return { rules: [{ userAgent: '*', allow: '/', disallow: '/api/' }], sitemap: `${SITE}/sitemap.xml` }
}
