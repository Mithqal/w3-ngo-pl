import { getDict, href, LOCALES, PAGES, type Locale, type PageKey } from '@/lib/i18n'
import { searchIndex } from '@/lib/search'
import { CONTACT_EMAIL, ORG, SOCIAL, STAGING } from '@/lib/site'
import SiteHeader from './SiteHeader'
import Reveal from './Reveal'
import { Facebook, Heart, Instagram, LinkedIn, Mail } from './Icons'

export function Social({ className = '' }: { className?: string }) {
  const items = [
    { url: SOCIAL.facebook, label: 'Facebook', Icon: Facebook },
    { url: SOCIAL.instagram, label: 'Instagram', Icon: Instagram },
    { url: SOCIAL.linkedin, label: 'LinkedIn', Icon: LinkedIn },
  ].filter(i => i.url)
  return (
    <ul className={`social ${className}`}>
      {items.map(({ url, label, Icon }) => (
        <li key={label}><a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><Icon className="ic" /></a></li>
      ))}
    </ul>
  )
}

function Footer({ lang }: { lang: Locale }) {
  const t = getDict(lang)
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <a href={href(lang)} aria-label={t.header.home}><img src="/w3-logo.svg" width={1136} height={536} alt="" /></a>
          <p>{ORG.legalName}<br />{ORG.city}{ORG.krs && <><br />KRS: {ORG.krs}</>}{ORG.nip && <> · NIP: {ORG.nip}</>}</p>
        </div>
        <nav aria-label={t.footer.org}>
          <h2>{t.footer.org}</h2>
          <ul>
            <li><a href={href(lang, 'about')}>{t.nav.about}</a></li>
            <li><a href={`${href(lang, 'about')}#team`}>{t.footer.team}</a></li>
            <li><a href={`${href(lang, 'about')}#partners`}>{t.footer.partners}</a></li>
            <li><a href={`${href(lang, 'about')}#documents`}>{t.footer.docs}</a></li>
          </ul>
        </nav>
        <nav aria-label={t.footer.info}>
          <h2>{t.footer.info}</h2>
          <ul>
            <li><a href={href(lang, 'programs')}>{t.nav.programs}</a></li>
            <li><a href={href(lang, 'news')}>{t.nav.news}</a></li>
            <li><a href={href(lang, 'join')}>{t.nav.join}</a></li>
            <li><a href={href(lang, 'privacy')}>{t.nav.privacy}</a></li>
          </ul>
        </nav>
        <div>
          <h2>{t.footer.contact}</h2>
          <p><a className="mail" href={`mailto:${CONTACT_EMAIL}`}><Mail className="ic" />{CONTACT_EMAIL}</a></p>
          <Social />
          <p className="footer-support"><a className="btn btn-red btn-sm" href={href(lang, 'support')}><Heart className="ic" />{t.nav.support}</a></p>
        </div>
      </div>
      <div className="footer-bar">
        <div className="wrap footer-bar-inner">
          <span>© {year} {ORG.legalName}. {t.footer.rights}</span>
          <span>{t.footer.cookies}</span>
          <span className="footer-langs">
            {LOCALES.map(l => <a key={l} href={`/${l}`} hrefLang={l} lang={l}>{l.toUpperCase()}</a>)}
          </span>
        </div>
      </div>
    </footer>
  )
}

/** Header + main + footer for every page. `alternates` maps each language to this page's counterpart URL. */
export default function Shell({ lang, current, alternates, children }: {
  lang: Locale; current?: PageKey; alternates?: Record<Locale, string>; children: React.ReactNode
}) {
  const t = getDict(lang)
  const links = Object.fromEntries([['home', href(lang)], ...PAGES.map(k => [k, href(lang, k)])]) as Record<PageKey | 'home', string>
  const alt = alternates || (Object.fromEntries(LOCALES.map(l => [l, current ? href(l, current) : href(l)])) as Record<Locale, string>)
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      {STAGING && <div className="staging" role="note">{t.staging}</div>}
      <SiteHeader t={t} lang={lang} links={links} alternates={alt} current={current} index={searchIndex(lang)} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer lang={lang} />
      <Reveal />
    </>
  )
}
