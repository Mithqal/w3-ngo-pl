import type { Metadata } from 'next'
import { DEFAULT_LOCALE, LOCALES, OG_LOCALE, type Locale } from './i18n'
import { SITE, STAGING } from './site'

/** Per-page metadata with canonical + hreflang links to the same page in every language. */
export function pageMeta({ lang, title, description, paths, image, type = 'website' }: {
  lang: Locale; title: string; description: string; paths: Record<Locale, string>; image?: string; type?: 'website' | 'article'
}): Metadata {
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    alternates: {
      canonical: paths[lang],
      languages: { ...Object.fromEntries(LOCALES.map(l => [l, paths[l]])), 'x-default': paths[DEFAULT_LOCALE] },
    },
    openGraph: {
      type, title, description, url: paths[lang], siteName: 'Wiosenny Wiatr Wieje',
      locale: OG_LOCALE[lang], alternateLocale: LOCALES.filter(l => l !== lang).map(l => OG_LOCALE[l]),
      images: [{ url: image || '/og.png', width: 1200, height: 630, alt: 'Wiosenny Wiatr Wieje' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image || '/og.png'] },
    robots: STAGING ? { index: false, follow: false } : undefined,
  }
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
