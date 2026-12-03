import { Fragment } from 'react'
import { PageHero } from '@/components/Blocks'
import ContactForm from '@/components/ContactForm'
import { Social } from '@/components/Shell'
import { Bank, Card, Heart, Mail } from '@/components/Icons'
import { getDict, href, type Locale } from '@/lib/i18n'
import { BANK, CONTACT_EMAIL, DONATE_URL } from '@/lib/site'

export function Join({ lang }: { lang: Locale }) {
  const t = getDict(lang)
  const j = t.join
  return (
    <>
      <PageHero eyebrow={j.eyebrow} title={j.title} lead={j.intro} crumbs={[{ label: 'W3', href: href(lang) }, { label: t.nav.join }]} />
      <section className="section alt">
        <div className="wrap">
          <ul className="audiences">
            {j.audiences.map(a => <li key={a.h} className="reveal"><h2 className="h3" style={{ fontSize: 'var(--step-2)' }}>{a.h}</h2><p>{a.p}</p></li>)}
          </ul>
        </div>
      </section>
      <section className="section" id="form">
        <div className="wrap contact-grid">
          <div className="contact-card">
            <div><h2>{t.contact.email}</h2><a className="big-mail" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div>
            <div><h2>{t.contact.social}</h2><Social /></div>
          </div>
          <div className="form-card">
            <h2>{j.formTitle}</h2>
            <p>{j.formIntro}</p>
            <ContactForm kind="join" f={t.form} lang={lang} contact={CONTACT_EMAIL} privacyHref={href(lang, 'privacy')} />
          </div>
        </div>
      </section>
    </>
  )
}

export function Contact({ lang }: { lang: Locale }) {
  const t = getDict(lang)
  const c = t.contact
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.intro} crumbs={[{ label: 'W3', href: href(lang) }, { label: t.nav.contact }]} />
      <section className="section">
        <div className="wrap contact-grid">
          <div className="contact-card">
            <div><h2>{c.email}</h2><a className="big-mail" href={`mailto:${CONTACT_EMAIL}`}><Mail className="ic" />{CONTACT_EMAIL}</a></div>
            <div><h2>{c.social}</h2><Social /></div>
          </div>
          <div className="form-card">
            <h2>{c.formTitle}</h2>
            <p />
            <ContactForm kind="contact" f={t.form} lang={lang} contact={CONTACT_EMAIL} privacyHref={href(lang, 'privacy')} />
          </div>
        </div>
      </section>
    </>
  )
}

export function Support({ lang }: { lang: Locale }) {
  const t = getDict(lang)
  const s = t.support
  const hasBank = BANK.accounts.length > 0 && BANK.holder
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lead={s.intro} crumbs={[{ label: 'W3', href: href(lang) }, { label: t.nav.support }]} />
      <section className="section">
        <div className="wrap">
          <div className="pay">
            <article className="pay-card reveal">
              <h2><Bank className="ic" />{s.bankTitle}</h2>
              {hasBank ? (
                <dl className="data-list">
                  <dt>{s.holder}</dt><dd>{BANK.holder}</dd>
                  {BANK.bank && <><dt>{s.bank}</dt><dd>{BANK.bank}</dd></>}
                  {BANK.accounts.map(a => <Fragment key={a.currency}><dt>{s.account} ({a.currency})</dt><dd style={{ fontVariantNumeric: 'tabular-nums' }}>{a.iban}</dd></Fragment>)}
                  {BANK.swift && <><dt>{s.swift}</dt><dd>{BANK.swift}</dd></>}
                  <dt>{s.reference}</dt><dd>{s.referenceValue}</dd>
                </dl>
              ) : <p className="notice">{s.bankPending}</p>}
            </article>
            <article className="pay-card reveal">
              <h2><Card className="ic" />{s.onlineTitle}</h2>
              <p className="muted">{s.onlineText}</p>
              {DONATE_URL
                ? <a className="btn btn-red" href={DONATE_URL} target="_blank" rel="noopener noreferrer"><Heart className="ic" />{s.onlineCta}</a>
                : <p className="notice">{s.onlinePending}</p>}
            </article>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap wrap-text" style={{ marginInline: 'auto' }}>
          <h2 className="h3 reveal">{s.usesTitle}</h2>
          <ul className="uses reveal">{s.uses.map(u => <li key={u}>{u}</li>)}</ul>
          <p className="reveal" style={{ marginTop: 'var(--space-xl)' }}>{s.other} <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        </div>
      </section>
    </>
  )
}
