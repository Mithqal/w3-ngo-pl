import { Fragment } from 'react'
import { Partners, PageHero, SupportBand, Values } from '@/components/Blocks'
import Photo from '@/components/Photo'
import { Doc } from '@/components/Icons'
import { getDict, href, type Locale } from '@/lib/i18n'
import { ORG } from '@/lib/site'

export default function About({ lang }: { lang: Locale }) {
  const t = getDict(lang)
  const a = t.about
  const official = [
    [{ pl: 'Nazwa', hu: 'Név', en: 'Name' }[lang], ORG.legalName], ['KRS', ORG.krs], ['NIP', ORG.nip], ['REGON', ORG.regon], [{ pl: 'Adres', hu: 'Székhely', en: 'Address' }[lang], ORG.address],
  ].filter(([, v]) => v)
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} tagline={a.tagline}
        crumbs={[{ label: 'W3', href: href(lang) }, { label: t.nav.about }]} />

      <section className="section">
        <div className="wrap split">
          <div className="prose reveal">
            {a.intro.map((p, i) => <p key={i} className={i === 0 ? 'lead' : undefined}>{p}</p>)}
          </div>
          <Photo alt={t.home.aboutPhoto} label={t.home.aboutPhoto} tint="cream" ratio="4 / 3" className="reveal" />
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="cols-2">
            {a.blocks.map(b => (
              <div key={b.h} className="prose reveal">
                <h2>{b.h}</h2>
                {b.p.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            ))}
          </div>
          <p className="motto reveal">{a.motto}</p>
          <p className="muted reveal" style={{ textAlign: 'center', maxWidth: '40rem', margin: '0 auto' }}>{a.welcome}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="mission">
        <div className="wrap">
          <div className="prose reveal" style={{ marginInline: 'auto' }}>
            <h2 id="mission" className="h2" style={{ marginTop: 0 }}>{a.missionTitle}</h2>
            {a.mission.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="reveal" style={{ marginTop: 'var(--space-2xl)' }}><Values lang={lang} /></div>
        </div>
      </section>

      <section className="section alt" id="team" aria-labelledby="team-title">
        <div className="wrap">
          <h2 id="team-title" className="h2 reveal" style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>{a.teamTitle}</h2>
          <div className="team">
            {a.team.map(m => (
              <article key={m.name} className="member reveal">
                <Photo alt={`${a.portrait}: ${m.name}`} tint="cream" ratio="1 / 1" sizes="11rem" />
                <h3>{m.name}</h3>
                <p className="role">{m.role}</p>
                <p>{m.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight paper" id="partners">
        <div className="wrap reveal"><Partners lang={lang} title={a.partnersTitle} /></div>
      </section>

      <section className="section" id="documents" aria-labelledby="docs-title">
        <div className="wrap">
          <div className="prose reveal">
            <h2 id="docs-title" className="h2" style={{ marginTop: 0 }}>{a.docsTitle}</h2>
            <p>{a.docsIntro}</p>
          </div>
          <ul className="docs reveal" style={{ marginTop: 'var(--space-l)' }}>
            {a.docs.map(d => <li key={d}><Doc className="ic" /><span>{d}</span><span className="pending">{t.common.tbc}</span></li>)}
          </ul>
          {official.length > 0 && (
            <div className="reveal" style={{ marginTop: 'var(--space-xl)' }}>
              <h3 className="h3">{a.officialData}</h3>
              <dl className="data-list">{official.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}</dl>
            </div>
          )}
        </div>
      </section>

      <SupportBand lang={lang} />
    </>
  )
}
