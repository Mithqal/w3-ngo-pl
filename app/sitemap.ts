import type { MetadataRoute } from 'next'
import { NEWS, programItems } from '@/lib/content'
import { DEFAULT_LOCALE, LOCALES, PAGES, href, type Locale, type PageKey } from '@/lib/i18n'
import { SITE } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (paths: Record<Locale, string>, priority: number) => LOCALES.map(l => ({
    url: `${SITE}${paths[l]}`,
    priority,
    alternates: { languages: { ...Object.fromEntries(LOCALES.map(x => [x, `${SITE}${paths[x]}`])), 'x-default': `${SITE}${paths[DEFAULT_LOCALE]}` } },
  }))
  const by = (f: (l: Locale) => string) => Object.fromEntries(LOCALES.map(l => [l, f(l)])) as Record<Locale, string>
  return [
    ...entry(by(l => `/${l}`), 1),
    ...PAGES.flatMap(k => entry(by(l => href(l, k as PageKey)), k === 'privacy' ? 0.2 : 0.8)),
    ...programItems().flatMap(i => entry(by(l => href(l, 'programs', i.slug[l])), 0.6)),
    ...NEWS.flatMap(n => entry(by(l => href(l, 'news', n.slug[l])), 0.5)),
  ]
}
