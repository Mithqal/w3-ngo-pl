import { getDict, href, LOCALES, type Locale } from '@/lib/i18n'
import { CONTACT_EMAIL, ORG, PHOTOS, SOCIAL, STAGING } from '@/lib/site'
import SiteHeader from './SiteHeader'
import Reveal from './Reveal'
import { Facebook, Instagram, LinkedIn, Mail } from './Icons'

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
  return (
    <footer className="footer">
      <div className="wrap footer-grid footer-onepager">
        <div className="footer-brand">
          <a href={href(lang)} aria-label={t.header.home}><img src="/w3-logo.svg" width={1136} height={536} alt="" /></a>
          <p>{ORG.legalName}<br />{ORG.city}{ORG.krs && <><br />KRS: {ORG.krs}</>}{ORG.nip && <> · NIP: {ORG.nip}</>}</p>
        </div>
        <div>
          <h2>{t.footer.contact}</h2>
          <p><a className="mail" href={`mailto:${CONTACT_EMAIL}`}><Mail className="ic" />{CONTACT_EMAIL}</a></p>
          <Social />
        </div>
        <div className="footer-legal">
          <p><a href={href(lang, 'privacy')}>{t.nav.privacy}</a></p>
          <p>{t.footer.cookies}</p>
          <p className="credits">
            {t.onepager.credits}:{' '}
            {Object.values(PHOTOS).map((p, i) => (
              <span key={p.src}>{i > 0 && ' · '}<a href={p.source} target="_blank" rel="noopener noreferrer">{p.credit}</a>, <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a>, Wikimedia Commons</span>
            ))}
          </p>
          <p>© {new Date().getFullYear()} {ORG.legalName}. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}

/** Header + main + footer. `alternates` maps each language to this page's counterpart URL. */
export default function Shell({ lang, alternates, children }: { lang: Locale; alternates?: Record<Locale, string>; children: React.ReactNode }) {
  const t = getDict(lang)
  const alt = alternates || (Object.fromEntries(LOCALES.map(l => [l, href(l)])) as Record<Locale, string>)
  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      {STAGING && <div className="staging" role="note">{t.staging}</div>}
      <SiteHeader t={t} lang={lang} home={href(lang)} alternates={alt} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer lang={lang} />
      <Reveal />
    </>
  )
}
