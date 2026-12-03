import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Shell from '@/components/Shell'
import { PageHero } from '@/components/Blocks'
import ContactForm from '@/components/ContactForm'
import Photo from '@/components/Photo'
import { ArrowLeft, Calendar, Clock, Pin, Ticket } from '@/components/Icons'
import { NEWS, findNews, findProgram, isPast, programItems, type EventItem, type NewsItem, type ProjectItem } from '@/lib/content'
import { fmtDate, fmtEventWhen, warsawISO } from '@/lib/format'
import { LOCALES, SLUGS, getDict, href, isLocale, pageFromSlug, type Locale } from '@/lib/i18n'
import { JsonLd, pageMeta } from '@/lib/seo'
import { CONTACT_EMAIL, SITE, STAGING } from '@/lib/site'

export const dynamicParams = false
export const revalidate = 86400

export function generateStaticParams() {
  return LOCALES.flatMap(lang => [
    ...programItems().map(i => ({ lang, page: SLUGS[lang].programs, item: i.slug[lang] })),
    ...NEWS.map(n => ({ lang, page: SLUGS[lang].news, item: n.slug[lang] })),
  ])
}

type Found = { lang: Locale; section: 'programs' | 'news'; entry: EventItem | ProjectItem | NewsItem }

async function resolve(params: Promise<{ lang: string; page: string; item: string }>): Promise<Found | null> {
  const { lang, page, item } = await params
  if (!isLocale(lang)) return null
  const section = pageFromSlug(lang, page)
  if (section === 'programs') { const entry = findProgram(lang, item); return entry ? { lang, section, entry } : null }
  if (section === 'news') { const entry = findNews(lang, item); return entry ? { lang, section, entry } : null }
  return null
}

const altPaths = (f: Found) => Object.fromEntries(LOCALES.map(l => [l, href(l, f.section, f.entry.slug[l])])) as Record<Locale, string>
const describe = (e: Found['entry'], l: Locale) => (e.kind === 'news' ? e.excerpt[l] : e.summary[l])

export async function generateMetadata({ params }: { params: Promise<{ lang: string; page: string; item: string }> }): Promise<Metadata> {
  const f = await resolve(params)
  if (!f) return {}
  return pageMeta({
    lang: f.lang, title: `${f.entry.title[f.lang]} | W3`, description: describe(f.entry, f.lang), paths: altPaths(f),
    image: f.entry.image, type: f.entry.kind === 'news' ? 'article' : 'website',
  })
}

export default async function Item({ params }: { params: Promise<{ lang: string; page: string; item: string }> }) {
  const f = await resolve(params)
  if (!f) notFound()
  const { lang, entry } = f
  const t = getDict(lang)
  const crumbs = [{ label: 'W3', href: href(lang) }, { label: t.nav[f.section], href: href(lang, f.section) }, { label: entry.title[lang] }]
  return (
    <Shell lang={lang} current={f.section} alternates={altPaths(f)}>
      {entry.kind === 'event' && <EventView e={entry} lang={lang} crumbs={crumbs} />}
      {entry.kind === 'project' && <ProjectView p={entry} lang={lang} crumbs={crumbs} />}
      {entry.kind === 'news' && <NewsView n={entry} lang={lang} crumbs={crumbs} />}
    </Shell>
  )
}

type Crumbs = { label: string; href?: string }[]
const Sample = ({ lang, on }: { lang: Locale; on?: boolean }) => (on && STAGING ? <span className="tag tag-sample" style={{ marginTop: 'var(--space-s)', display: 'inline-block' }}>{getDict(lang).sample}</span> : null)

function EventView({ e, lang, crumbs }: { e: EventItem; lang: Locale; crumbs: Crumbs }) {
  const t = getDict(lang)
  const ev = t.programs.event
  const past = isPast(e)
  const today = new Date().toLocaleString('sv-SE', { timeZone: 'Europe/Warsaw' }).slice(0, 10)
  const closed = !!e.deadline && e.deadline < today
  const canRegister = !past && !closed && e.registration.type !== 'none'
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Event', name: e.title[lang], description: e.summary[lang],
        startDate: warsawISO(e.start), ...(e.end ? { endDate: warsawISO(e.end) } : {}),
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', eventStatus: 'https://schema.org/EventScheduled',
        location: { '@type': 'Place', name: e.location[lang], address: { '@type': 'PostalAddress', addressLocality: 'Warszawa', addressCountry: 'PL' } },
        organizer: { '@type': 'Organization', name: 'Wiosenny Wiatr Wieje', url: SITE }, inLanguage: lang,
        ...(e.image ? { image: `${SITE}${e.image}` } : {}),
      }} />
      <PageHero eyebrow={t.themes[e.theme]} title={e.title[lang]} lead={e.summary[lang]} crumbs={crumbs}><Sample lang={lang} on={e.sample} /></PageHero>
      <section className="section">
        <div className="wrap detail">
          <div className="detail-main">
            <Photo src={e.image} alt={e.title[lang]} label={t.common.photo} tint={e.tint} priority sizes="(max-width: 1080px) 100vw, 60vw" />
            {past && <p className="notice" style={{ marginBottom: 'var(--space-l)' }}>{ev.past}</p>}
            <div className="prose">{e.body[lang].map((p, i) => <p key={i}>{p}</p>)}</div>
            {canRegister && e.registration.type === 'form' && (
              <div className="register" id="register">
                <h2>{ev.register}</h2>
                <ContactForm kind="event" f={t.form} lang={lang} contact={CONTACT_EMAIL} privacyHref={href(lang, 'privacy')} event={{ id: e.id, title: e.title[lang] }} />
              </div>
            )}
            <a className="back" href={href(lang, 'programs')}><ArrowLeft className="ic" />{ev.back}</a>
          </div>
          <aside className="detail-aside">
            <div className="facts">
              <dl>
                <div><dt><Calendar className="ic" />{ev.when}</dt><dd><time dateTime={e.start}>{fmtEventWhen(lang, e.start, e.end)}</time></dd></div>
                <div><dt><Pin className="ic" />{ev.where}</dt><dd>{e.location[lang]}</dd></div>
                {e.fee && <div><dt><Ticket className="ic" />{ev.fee}</dt><dd>{e.fee[lang]}</dd></div>}
                {e.deadline && <div><dt><Clock className="ic" />{ev.deadline}</dt><dd><time dateTime={e.deadline}>{fmtDate(lang, e.deadline)}</time></dd></div>}
              </dl>
              {canRegister && e.registration.type === 'form' && <a className="btn btn-red" href="#register">{ev.registerLink}</a>}
              {canRegister && e.registration.type === 'link' && <a className="btn btn-red" href={e.registration.url} target="_blank" rel="noopener noreferrer">{ev.registerLink}</a>}
              {!past && closed && <p className="notice" style={{ marginTop: 'var(--space-m)' }}>{ev.registerClosed}</p>}
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

function ProjectView({ p, lang, crumbs }: { p: ProjectItem; lang: Locale; crumbs: Crumbs }) {
  const t = getDict(lang)
  const pr = t.programs.project
  return (
    <>
      <PageHero eyebrow={`${pr.type} · ${t.themes[p.theme]}`} title={p.title[lang]} lead={p.summary[lang]} crumbs={crumbs}><Sample lang={lang} on={p.sample} /></PageHero>
      <section className="section">
        <div className="wrap detail">
          <div className="detail-main">
            <Photo src={p.image} alt={p.title[lang]} label={t.common.photo} tint={p.tint} priority sizes="(max-width: 1080px) 100vw, 60vw" />
            <div className="prose">
              {p.body[lang].map((x, i) => <p key={i}>{x}</p>)}
              {p.results && <><h2>{pr.results}</h2><ul>{p.results[lang].map((r, i) => <li key={i}>{r}</li>)}</ul></>}
            </div>
            <a className="back" href={href(lang, 'programs')}><ArrowLeft className="ic" />{t.programs.event.back}</a>
          </div>
          <aside className="detail-aside">
            <div className="facts">
              <dl>
                <div><dt>{pr.goal}</dt><dd>{p.goal[lang]}</dd></div>
                <div><dt><Calendar className="ic" />{pr.period}</dt><dd>{p.period[lang]}</dd></div>
                {p.partners?.length ? <div><dt>{pr.partners}</dt><dd>{p.partners.join(', ')}</dd></div> : null}
              </dl>
              <a className="btn btn-green" href={`${href(lang, 'join')}#form`}>{t.nav.join}</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

function NewsView({ n, lang, crumbs }: { n: NewsItem; lang: Locale; crumbs: Crumbs }) {
  const t = getDict(lang)
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'NewsArticle', headline: n.title[lang], description: n.excerpt[lang],
        datePublished: n.date, inLanguage: lang, author: { '@type': 'Organization', name: 'Wiosenny Wiatr Wieje' },
        publisher: { '@type': 'Organization', name: 'Wiosenny Wiatr Wieje', logo: { '@type': 'ImageObject', url: `${SITE}/icon.png` } },
        ...(n.image ? { image: `${SITE}${n.image}` } : {}),
      }} />
      <PageHero eyebrow={`${fmtDate(lang, n.date)} · ${t.news.categories[n.category]}`} title={n.title[lang]} lead={n.excerpt[lang]} crumbs={crumbs}><Sample lang={lang} on={n.sample} /></PageHero>
      <section className="section">
        <div className="wrap wrap-text" style={{ marginInline: 'auto' }}>
          <Photo src={n.image} alt={n.title[lang]} label={t.common.photo} tint={n.tint} ratio="16 / 9" priority sizes="(max-width: 720px) 100vw, 42rem" />
          <div className="prose" style={{ marginTop: 'var(--space-xl)' }}>{n.body[lang].map((p, i) => <p key={i}>{p}</p>)}</div>
          <a className="back" href={href(lang, 'news')}><ArrowLeft className="ic" />{t.news.back}</a>
        </div>
      </section>
    </>
  )
}
