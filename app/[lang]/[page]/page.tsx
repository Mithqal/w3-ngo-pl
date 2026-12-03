import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Shell from '@/components/Shell'
import Privacy from '@/components/pages/Privacy'
import { LOCALES, SLUGS, getDict, href, isLocale, pageFromSlug, type Locale } from '@/lib/i18n'
import { pageMeta } from '@/lib/seo'

// One-pager: the privacy policy is the only sub-page (/pl/polityka-prywatnosci …).
export const dynamicParams = false
export function generateStaticParams() {
  return LOCALES.map(lang => ({ lang, page: SLUGS[lang].privacy }))
}

const paths = Object.fromEntries(LOCALES.map(l => [l, href(l, 'privacy')])) as Record<Locale, string>

async function resolve(params: Promise<{ lang: string; page: string }>) {
  const { lang, page } = await params
  return isLocale(lang) && pageFromSlug(lang, page) === 'privacy' ? lang : null
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; page: string }> }): Promise<Metadata> {
  const lang = await resolve(params)
  if (!lang) return {}
  const m = getDict(lang).privacy
  return pageMeta({ lang, title: `${m.metaTitle} | W3`, description: m.metaDescription, paths })
}

export default async function Page({ params }: { params: Promise<{ lang: string; page: string }> }) {
  const lang = await resolve(params)
  if (!lang) notFound()
  return <Shell lang={lang} alternates={paths}><Privacy lang={lang} /></Shell>
}
