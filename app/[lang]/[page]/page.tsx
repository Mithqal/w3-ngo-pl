import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Shell from '@/components/Shell'
import About from '@/components/pages/About'
import Programs from '@/components/pages/Programs'
import News from '@/components/pages/News'
import Privacy from '@/components/pages/Privacy'
import { Contact, Join, Support } from '@/components/pages/Forms'
import { LOCALES, PAGES, SLUGS, getDict, href, isLocale, pageFromSlug, type Locale, type PageKey } from '@/lib/i18n'
import { pageMeta } from '@/lib/seo'

// Every page exists at a localized slug in each language: /hu/rolunk, /pl/o-nas, /en/about …
export const dynamicParams = false
export const revalidate = 86400
export function generateStaticParams() {
  return LOCALES.flatMap(lang => PAGES.map(k => ({ lang, page: SLUGS[lang][k] })))
}

const paths = (k: PageKey) => Object.fromEntries(LOCALES.map(l => [l, href(l, k)])) as Record<Locale, string>

async function resolve(params: Promise<{ lang: string; page: string }>) {
  const { lang, page } = await params
  if (!isLocale(lang)) return null
  const key = pageFromSlug(lang, page)
  return key ? { lang, key } : null
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; page: string }> }): Promise<Metadata> {
  const r = await resolve(params)
  if (!r) return {}
  const t = getDict(r.lang)
  const m = t[r.key]
  return pageMeta({ lang: r.lang, title: `${m.metaTitle} | W3`, description: m.metaDescription, paths: paths(r.key) })
}

const VIEWS: Record<PageKey, (p: { lang: Locale }) => React.ReactNode> = {
  about: About, programs: Programs, news: News, join: Join, contact: Contact, support: Support, privacy: Privacy,
}

export default async function Page({ params }: { params: Promise<{ lang: string; page: string }> }) {
  const r = await resolve(params)
  if (!r) notFound()
  const View = VIEWS[r.key]
  return (
    <Shell lang={r.lang} current={r.key} alternates={paths(r.key)}>
      <View lang={r.lang} />
    </Shell>
  )
}
