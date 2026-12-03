'use client'

import { useEffect, useRef, useState } from 'react'
import type { Dict, Locale, PageKey } from '@/lib/i18n'
import { LOCALES } from '@/lib/i18n'
import type { SearchEntry } from '@/lib/search'
import { CloseIcon, Heart, MenuIcon, SearchIcon } from './Icons'

const NAV: PageKey[] = ['about', 'programs', 'news', 'join', 'contact']

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l')

export default function SiteHeader({ t, lang, links, alternates, current, index }: {
  t: Dict
  lang: Locale
  links: Record<PageKey | 'home', string>
  alternates: Record<Locale, string>
  current?: PageKey
  index: SearchEntry[]
}) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth > 1024 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    document.body.classList.add('menu-open')
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.body.classList.remove('menu-open')
    }
  }, [open])

  // "/" opens search from anywhere except form fields.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) && !el.isContentEditable) { e.preventDefault(); openSearch() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function openSearch() {
    setOpen(false)
    dialog.current?.showModal()
    requestAnimationFrame(() => input.current?.focus())
  }

  const terms = norm(q).split(/\s+/).filter(Boolean)
  const results = q.trim().length < 2 ? [] : index
    .map(e => {
      const title = norm(e.title), text = norm(e.text)
      if (!terms.every(w => title.includes(w) || text.includes(w))) return null
      return { e, score: terms.reduce((s, w) => s + (title.includes(w) ? 3 : 1), 0) + (e.type === 'page' ? 0 : 1) }
    })
    .filter((x): x is { e: SearchEntry; score: number } => !!x)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)

  const LangSwitch = ({ className = '' }: { className?: string }) => (
    <ul className={`lang ${className}`} aria-label={t.header.language}>
      {LOCALES.map(l => (
        <li key={l}>
          <a href={alternates[l]} hrefLang={l} lang={l} aria-current={l === lang ? 'true' : undefined}>
            <span aria-hidden="true">{l.toUpperCase()}</span><span className="sr-only">{getLangName(l)}</span>
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <header className="header" data-open={open}>
      <div className="wrap header-inner">
        <a className="brand" href={links.home} aria-label={t.header.home}>
          <img src="/w3-logo.svg" width={1136} height={536} alt="" />
        </a>

        <nav className="nav" id="site-nav" aria-label={t.header.main}>
          <ul className="nav-list">
            {NAV.map(k => (
              <li key={k}>
                <a href={links[k]} aria-current={current === k ? 'page' : undefined} onClick={() => setOpen(false)}>{t.nav[k]}</a>
              </li>
            ))}
          </ul>
          <LangSwitch className="lang-menu" />
          <a className="btn btn-red nav-support" href={links.support}><Heart className="ic" />{t.nav.support}</a>
        </nav>

        <div className="tools">
          <LangSwitch className="lang-bar" />
          <button type="button" className="tool" onClick={openSearch} aria-label={t.header.search} title={t.header.search}>
            <SearchIcon className="ic" />
          </button>
          <a className="btn btn-red support" href={links.support} aria-current={current === 'support' ? 'page' : undefined}>
            <Heart className="ic" /><span className="support-label">{t.nav.support}</span>
          </a>
          <button type="button" className="tool menu-btn" aria-expanded={open} aria-controls="site-nav"
            aria-label={open ? t.header.menuClose : t.header.menuOpen} onClick={() => setOpen(o => !o)}>
            {open ? <CloseIcon className="ic" /> : <MenuIcon className="ic" />}
          </button>
        </div>
      </div>

      <dialog ref={dialog} className="search" aria-labelledby="search-title" onClose={() => setQ('')}
        onClick={e => { if (e.target === dialog.current) dialog.current?.close() }}>
        <div className="search-panel">
          <div className="search-head">
            <h2 id="search-title" className="sr-only">{t.search.title}</h2>
            <SearchIcon className="ic search-ic" />
            <input ref={input} type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={t.search.placeholder}
              aria-label={t.search.title} aria-controls="search-results" autoComplete="off" enterKeyHint="search" />
            <button type="button" className="tool" onClick={() => dialog.current?.close()} aria-label={t.search.close}><CloseIcon className="ic" /></button>
          </div>
          <div id="search-results" className="search-results" aria-live="polite">
            {q.trim().length < 2 ? <p className="search-note">{t.search.hint}</p>
              : results.length === 0 ? <p className="search-note">{t.search.none}</p>
              : (
                <ul>
                  {results.map(({ e }) => (
                    <li key={e.url}>
                      <a href={e.url}>
                        <span className="search-type">{t.search.types[e.type]}</span>
                        <span className="search-title">{e.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
          </div>
        </div>
      </dialog>
    </header>
  )
}

function getLangName(l: Locale) {
  return { pl: 'Polski', hu: 'Magyar', en: 'English' }[l]
}
