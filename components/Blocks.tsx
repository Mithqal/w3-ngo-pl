import { getDict, href, THEMES, type Locale } from '@/lib/i18n'
import { PARTNERS } from '@/lib/content'
import { STAGING } from '@/lib/site'
import { Heart, ValueIcon } from './Icons'

/** The five values, each linking to the matching programmes (brief: clickable, titles only). */
export function Values({ lang, linked = true }: { lang: Locale; linked?: boolean }) {
  const t = getDict(lang)
  return (
    <ul className="values" aria-label={t.home.valuesLabel}>
      {THEMES.map(k => {
        const inner = (<>
          <ValueIcon theme={k} className="value-ic" />
          <span className="value-name">{t.themes[k]}</span>
          <span className="rule" aria-hidden="true" />
        </>)
        return (
          <li key={k}>
            {linked ? <a className="value" href={`${href(lang, 'programs')}?t=${k}`}>{inner}</a> : <div className="value">{inner}</div>}
          </li>
        )
      })}
    </ul>
  )
}

/** Partner logos — only real, approved ones. In staging, empty slots show where they will go. */
export function Partners({ lang, title }: { lang: Locale; title: string }) {
  const t = getDict(lang)
  if (!PARTNERS.length && !STAGING) return null
  return (
    <div>
      <h2 className="partners-title">{title}</h2>
      <ul className="partners">
        {PARTNERS.length
          ? PARTNERS.map(p => (
            <li key={p.name} className="real">
              {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer"><img src={p.logo} alt={p.name} /></a> : <img src={p.logo} alt={p.name} />}
            </li>
          ))
          : Array.from({ length: 5 }, (_, i) => <li key={i}>{t.home.partnerSlot}</li>)}
      </ul>
    </div>
  )
}

export function SupportBand({ lang }: { lang: Locale }) {
  const t = getDict(lang)
  return (
    <section className="band" aria-labelledby="support-band">
      <div className="wrap band-grid">
        <h2 id="support-band">{t.supportBand.title}</h2>
        <p>{t.supportBand.text}</p>
        <div className="btn-row">
          <a className="btn btn-red" href={href(lang, 'support')}><Heart className="ic" />{t.supportBand.cta}</a>
          <a className="btn btn-ghost-light" href={href(lang, 'join')}>{t.supportBand.join}</a>
        </div>
      </div>
    </section>
  )
}

export function PageHero({ eyebrow, title, lead, tagline, crumbs, children }: {
  eyebrow?: string; title: string; lead?: string; tagline?: string; crumbs?: { label: string; href?: string }[]; children?: React.ReactNode
}) {
  return (
    <section className="page-hero">
      <div className="wrap">
        {crumbs && (
          <nav aria-label="breadcrumb">
            <ol className="crumbs">
              {crumbs.map((c, i) => <li key={i}>{c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}</li>)}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {tagline && <p className="tagline">{tagline}</p>}
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}
