'use client'

import { useEffect, useState } from 'react'
import type { Dict, Locale } from '@/lib/i18n'
import { LOCALES } from '@/lib/i18n'
import { CloseIcon, MenuIcon } from './Icons'

const SECTIONS = ['activities', 'about', 'join'] as const
const NAMES: Record<Locale, string> = { pl: 'Polski', hu: 'Magyar', en: 'English' }

/** One-pager header: logo, in-page section links, HU | PL | EN. */
export default function SiteHeader({ t, lang, home, alternates }: { t: Dict; lang: Locale; home: string; alternates: Record<Locale, string> }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth > 1080 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    document.body.classList.add('menu-open')
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.body.classList.remove('menu-open')
    }
  }, [open])

  const LangSwitch = ({ className = '' }: { className?: string }) => (
    <ul className={`lang ${className}`} aria-label={t.header.language}>
      {LOCALES.map(l => (
        <li key={l}>
          <a href={alternates[l]} hrefLang={l} lang={l} aria-current={l === lang ? 'true' : undefined}>
            <span aria-hidden="true">{l.toUpperCase()}</span><span className="sr-only">{NAMES[l]}</span>
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <header className="header" data-open={open}>
      <div className="wrap header-inner">
        <a className="brand" href={home} aria-label={t.header.home}>
          <img src="/w3-logo.svg" width={1136} height={536} alt="" />
        </a>
        <nav className="nav" id="site-nav" aria-label={t.header.main}>
          <ul className="nav-list">
            {SECTIONS.map(k => (
              <li key={k}><a href={`${home}#${k}`} onClick={() => setOpen(false)}>{t.onepager.nav[k]}</a></li>
            ))}
          </ul>
          <LangSwitch className="lang-menu" />
        </nav>
        <div className="tools">
          <LangSwitch className="lang-bar" />
          <button type="button" className="tool menu-btn" aria-expanded={open} aria-controls="site-nav"
            aria-label={open ? t.header.menuClose : t.header.menuOpen} onClick={() => setOpen(o => !o)}>
            {open ? <CloseIcon className="ic" /> : <MenuIcon className="ic" />}
          </button>
        </div>
      </div>
    </header>
  )
}
