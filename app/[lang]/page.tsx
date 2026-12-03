import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Shell, { Social } from '@/components/Shell'
import { EventCard, NewsCard, ProjectCard } from '@/components/Cards'
import { Partners, SupportBand, Values } from '@/components/Blocks'
import Photo from '@/components/Photo'
import { Arrow } from '@/components/Icons'
import { PROJECTS, latestNews, upcomingEvents } from '@/lib/content'
import { LOCALES, getDict, href, isLocale, type Locale } from '@/lib/i18n'
import { JsonLd, pageMeta } from '@/lib/seo'
import { CONTACT_EMAIL, ORG, SITE, SOCIAL } from '@/lib/site'

export const revalidate = 86400 // upcoming / past events roll over daily

const homePaths = Object.fromEntries(LOCALES.map(l => [l, `/${l}`])) as Record<Locale, string>

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const t = getDict(lang)
  return pageMeta({ lang, title: t.meta.title, description: t.meta.description, paths: homePaths })
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const t = getDict(lang)
  const h = t.home
  const upcoming = upcomingEvents().slice(0, 4)
  // Fill the row with an ongoing project when fewer than four events are announced.
  const fillers = PROJECTS.filter(p => p.ongoing).slice(0, Math.max(0, 4 - upcoming.length))

  return (
    <Shell lang={lang}>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'NGO', name: 'Wiosenny Wiatr Wieje', alternateName: ['W3', ORG.legalName],
        url: `${SITE}/${lang}`, logo: `${SITE}/icon.png`, email: CONTACT_EMAIL, foundingDate: String(ORG.founded),
        address: { '@type': 'PostalAddress', addressLocality: 'Warszawa', addressCountry: 'PL' },
        sameAs: Object.values(SOCIAL).filter(Boolean), description: t.meta.description,
      }} />

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{h.eyebrow}</p>
            <h1>{h.title}</h1>
            <p className="lead">{h.lead}</p>
            <p className="sub">{h.sub}</p>
            <div className="btn-row">
              <a className="btn btn-red" href={href(lang, 'about')}>{h.ctaAbout}</a>
              <a className="btn btn-ghost" href={href(lang, 'programs')}>{h.ctaPrograms}</a>
            </div>
          </div>
          <div className="hero-media">
            <Photo alt={h.heroPhoto} label={h.heroPhoto} tint="green" priority sizes="(max-width: 1080px) 100vw, 50vw" />
            <figure className="quote" lang="pl">
              <p>{h.quote}</p>
              <p lang={lang}>{h.quoteSub}</p>
            </figure>
          </div>
        </div>
      </section>

      <section className="section-tight alt" aria-label={h.valuesLabel}>
        <div className="wrap reveal"><Values lang={lang} /></div>
      </section>

      <section className="section" aria-labelledby="upcoming">
        <div className="wrap">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">{h.upcomingEyebrow}</p>
              <h2 id="upcoming" className="h2">{h.upcomingTitle}</h2>
            </div>
            <a className="more-link" href={href(lang, 'programs')}>{h.allPrograms} <Arrow className="ic" /></a>
          </div>
          {upcoming.length + fillers.length > 0 ? (
            <div className="grid grid-4 reveal">
              {upcoming.map(e => <EventCard key={e.id} e={e} lang={lang} />)}
              {fillers.map(p => <ProjectCard key={p.id} p={p} lang={lang} />)}
            </div>
          ) : (
            <div className="empty">{h.noUpcoming} <Social className="center" /></div>
          )}
        </div>
      </section>

      <section className="section alt" aria-labelledby="about-teaser">
        <div className="wrap split">
          <Photo alt={h.aboutPhoto} label={h.aboutPhoto} tint="red" ratio="4 / 3" className="reveal" />
          <div className="reveal">
            <p className="eyebrow">{h.aboutEyebrow}</p>
            <h2 id="about-teaser" className="h2">{h.aboutTitle}</h2>
            <div className="prose">{h.aboutText.map((p, i) => <p key={i}>{p}</p>)}</div>
            <div className="btn-row">
              <a className="btn btn-green" href={href(lang, 'about')}>{h.aboutCta}</a>
              <a className="more-link" href={`${href(lang, 'about')}#documents`}>{h.docsCta} <Arrow className="ic" /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight paper">
        <div className="wrap reveal"><Partners lang={lang} title={h.partnersTitle} /></div>
      </section>

      <section className="section" aria-labelledby="latest-news">
        <div className="wrap">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">{h.newsEyebrow}</p>
              <h2 id="latest-news" className="h2">{h.newsTitle}</h2>
            </div>
            <a className="more-link" href={href(lang, 'news')}>{h.allNews} <Arrow className="ic" /></a>
          </div>
          <div className="grid grid-3 reveal">
            {latestNews(3).map(n => <NewsCard key={n.id} n={n} lang={lang} />)}
          </div>
        </div>
      </section>

      <SupportBand lang={lang} />
    </Shell>
  )
}
