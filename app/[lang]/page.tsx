import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Shell from '@/components/Shell'
import ContactForm from '@/components/ContactForm'
import Photo from '@/components/Photo'
import { ValueIcon } from '@/components/Icons'
import { LOCALES, THEMES, getDict, href, isLocale, type Locale } from '@/lib/i18n'
import { JsonLd, pageMeta } from '@/lib/seo'
import { CONTACT_EMAIL, ORG, PHOTOS, SITE, SOCIAL, TEAM_PHOTOS } from '@/lib/site'

const homePaths = Object.fromEntries(LOCALES.map(l => [l, `/${l}`])) as Record<Locale, string>

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const t = getDict(lang)
  return pageMeta({ lang, title: t.meta.title, description: t.meta.description, paths: homePaths })
}

/** One-pager placeholder: hero → activities → about → join. */
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const t = getDict(lang)
  const h = t.home, a = t.about, o = t.onepager, j = t.join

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
              <a className="btn btn-red" href="#join">{t.nav.join}</a>
              <a className="btn btn-ghost" href="#about">{t.nav.about}</a>
            </div>
          </div>
          <div className="hero-media">
            <Photo src={PHOTOS.hero.src} alt={PHOTOS.hero.alt[lang]} priority sizes="(max-width: 1080px) 100vw, 50vw" />
            <figure className="quote" lang="pl">
              <p>{h.quote}</p>
              <p lang={lang}>{h.quoteSub}</p>
            </figure>
          </div>
        </div>
      </section>

      <section className="section alt anchor" id="activities" aria-labelledby="activities-title">
        <div className="wrap">
          <div className="section-head center reveal">
            <div>
              <p className="eyebrow">{o.activitiesEyebrow}</p>
              <h2 id="activities-title" className="h2">{o.activitiesTitle}</h2>
            </div>
          </div>
          <ul className="activities reveal">
            {THEMES.map(k => (
              <li key={k} className="activity">
                <ValueIcon theme={k} className="value-ic" />
                <div>
                  <h3>{t.themes[k]}</h3>
                  <span className="rule" aria-hidden="true" />
                  <p>{o.activities[k]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section anchor" id="about" aria-labelledby="about-title">
        <div className="wrap about-grid">
          <div className="reveal">
            <p className="eyebrow">{a.eyebrow}</p>
            <h2 id="about-title" className="h2">{a.tagline}</h2>
            <div className="prose">
              <p className="lead">{a.intro[0]}</p>
              <p>{a.intro[1]}</p>
              <p>{a.blocks[1].p[0]}</p>
            </div>
          </div>
          <Photo src={PHOTOS.about.src} alt={PHOTOS.about.alt[lang]} ratio="4 / 3" className="reveal" sizes="(max-width: 1080px) 100vw, 45vw" />
        </div>
        <div className="wrap">
          <p className="motto reveal">{a.motto}</p>
          <h3 className="h3 reveal" style={{ textAlign: 'center', margin: '0 0 var(--space-l)' }}>{a.teamTitle}</h3>
          <div className="team">
            {a.team.map((m, i) => (
              <article key={m.name} className="member reveal">
                <Photo src={TEAM_PHOTOS[i] || undefined} alt={`${a.portrait}: ${m.name}`} tint="cream" ratio="1 / 1" sizes="11rem" />
                <h3>{m.name}</h3>
                <p className="role">{m.role}</p>
                <p>{m.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt anchor" id="join" aria-labelledby="join-title">
        <div className="wrap">
          <div className="prose reveal">
            <p className="eyebrow">{o.joinEyebrow}</p>
            <h2 id="join-title" className="h2" style={{ marginTop: 0 }}>{o.joinTitle}</h2>
            <p>{j.intro}</p>
          </div>
          <ul className="join-audiences reveal">
            {j.audiences.map(x => <li key={x.h}><h3>{x.h}</h3><p>{x.p}</p></li>)}
          </ul>
          <div className="form-card reveal" id="form" style={{ marginTop: 'var(--space-2xl)', maxWidth: '48rem', marginInline: 'auto' }}>
            <h3 className="h3" style={{ marginTop: 0 }}>{j.formTitle}</h3>
            <p className="muted">{j.formIntro}</p>
            <ContactForm kind="join" f={t.form} lang={lang} contact={CONTACT_EMAIL} privacyHref={href(lang, 'privacy')} />
          </div>
        </div>
      </section>
    </Shell>
  )
}
