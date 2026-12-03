'use client'

import { useEffect, useState } from 'react'
import type { Theme } from '@/lib/i18n'

/** Theme chips for the programmes page. Reads/writes ?t=<theme> so the five value icons can deep-link here. */
export default function ProgramFilter({ themes, labels, allLabel, groupLabel, children }: {
  themes: readonly Theme[]; labels: Record<Theme, string>; allLabel: string; groupLabel: string; children: React.ReactNode
}) {
  const [active, setActive] = useState<Theme | ''>('')

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('t') || ''
    if ((themes as readonly string[]).includes(t)) setActive(t as Theme)
  }, [themes])

  function pick(t: Theme | '') {
    setActive(t)
    const url = new URL(window.location.href)
    if (t) url.searchParams.set('t', t); else url.searchParams.delete('t')
    window.history.replaceState(null, '', url)
  }

  return (
    <div data-filter={active || undefined}>
      <div className="filters" role="group" aria-label={groupLabel}>
        <span className="filters-label" aria-hidden="true">{groupLabel}</span>
        <button type="button" className="filter" aria-pressed={active === ''} onClick={() => pick('')}>{allLabel}</button>
        {themes.map(t => (
          <button key={t} type="button" className="filter" aria-pressed={active === t} onClick={() => pick(t)}>{labels[t]}</button>
        ))}
      </div>
      {children}
    </div>
  )
}
