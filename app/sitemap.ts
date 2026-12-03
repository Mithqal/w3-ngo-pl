import type { MetadataRoute } from 'next'
import { DEFAULT_LOCALE, LOCALES, href, type Locale } from '@/lib/i18n'
import { SITE } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (f: (l: Locale) => string, priority: number) => LOCALES.map(l => ({
    url: `${SITE}${f(l)}`,
    priority,
    alternates: { languages: { ...Object.fromEntries(LOCALES.map(x => [x, `${SITE}${f(x)}`])), 'x-default': `${SITE}${f(DEFAULT_LOCALE)}` } },
  }))
  return [...entry(l => `/${l}`, 1), ...entry(l => href(l, 'privacy'), 0.2)]
}
