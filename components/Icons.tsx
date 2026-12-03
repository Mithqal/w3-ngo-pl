import type { Theme } from '@/lib/i18n'

type P = { className?: string }
const ui = (d: React.ReactNode, sw = 1.8) => ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)

export const Heart = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 20.6 10.6 19.3C5.4 14.6 2 11.5 2 7.7 2 4.6 4.4 2.2 7.5 2.2c1.7 0 3.4.8 4.5 2.1 1.1-1.3 2.8-2.1 4.5-2.1 3.1 0 5.5 2.4 5.5 5.5 0 3.8-3.4 6.9-8.6 11.6L12 20.6Z" />
  </svg>
)
export const SearchIcon = ui(<><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20 20-4.8-4.8" /></>)
export const MenuIcon = ui(<path d="M4 7h16M4 12h16M4 17h16" />)
export const CloseIcon = ui(<path d="M6 6l12 12M18 6 6 18" />)
export const Arrow = ui(<path d="M5 12h14M13 6l6 6-6 6" />)
export const ArrowLeft = ui(<path d="M19 12H5M11 6l-6 6 6 6" />)
export const Camera = ui(<><path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2.3l1.5-2h7.4l1.5 2h2.3A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-9Z" /><circle cx="12" cy="13" r="3.5" /></>, 1.5)
export const Calendar = ui(<><rect x="3.5" y="5" width="17" height="15" rx="1.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>, 1.6)
export const Pin = ui(<><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>, 1.6)
export const Ticket = ui(<><path d="M3.5 8V6.5h17V8a2.5 2.5 0 0 0 0 5v4.5h-17V13a2.5 2.5 0 0 0 0-5Z" /><path d="M14 6.5v11" strokeDasharray="2 2" /></>, 1.6)
export const Clock = ui(<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>, 1.6)
export const Mail = ui(<><rect x="3" y="5.5" width="18" height="13" rx="1.5" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></>, 1.6)
export const Doc = ui(<><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>, 1.6)
export const Bank = ui(<><path d="M3 9.5 12 4l9 5.5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18" /></>, 1.6)
export const Card = ui(<><rect x="2.5" y="5.5" width="19" height="13" rx="1.5" /><path d="M2.5 10h19M6 15h4" /></>, 1.6)

export const Instagram = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
  </svg>
)
export const LinkedIn = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.25H3V9.75Zm6.5 0h3.8v1.55h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.05c0-1.2-.02-2.75-1.68-2.75-1.68 0-1.94 1.31-1.94 2.66V21h-4V9.75Z" />
  </svg>
)
export const Facebook = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46H16.6V4.46A21 21 0 0 0 14.3 4.3c-2.3 0-3.8 1.4-3.8 3.97V10.5H8v3h2.5V21h3Z" />
  </svg>
)

/** Five value icons in the brief's style: deep-green line drawing with a brand-red accent. */
export function ValueIcon({ theme, className }: { theme: Theme; className?: string }) {
  const g = { stroke: 'var(--green)', strokeWidth: 2.2, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  const r = { ...g, stroke: 'var(--red)' }
  const body: Record<Theme, React.ReactNode> = {
    community: (<>
      <circle cx="24" cy="14" r="5" {...g} /><path d="M14 38v-4a10 10 0 0 1 20 0v4" {...g} />
      <circle cx="10.5" cy="19" r="3.6" {...r} /><path d="M3.5 36v-2a7 7 0 0 1 9.5-6.5" {...r} />
      <circle cx="37.5" cy="19" r="3.6" {...r} /><path d="M44.5 36v-2a7 7 0 0 0-9.5-6.5" {...r} />
    </>),
    culture: (<>
      <path d="M24 43V24" {...g} /><path d="M24 36c-5 0-9-3-10-8 5 0 9 3 10 8Zm0-4c5 0 9-3 10-8-5 0-9 3-10 8Z" {...g} />
      <path d="M24 24c-5-1.5-8-5.5-8-11 3 0 5.5 1.5 8 4 2.5-2.5 5-4 8-4 0 5.5-3 9.5-8 11Z" {...r} />
      <path d="M24 17c0-4 0-7 0-10" {...r} />
    </>),
    volunteering: (<>
      <path d="M24 24.5s-6.5-4-6.5-8.3A3.6 3.6 0 0 1 24 14a3.6 3.6 0 0 1 6.5 2.2c0 4.3-6.5 8.3-6.5 8.3Z" {...r} />
      <path d="M5 30l7-3.5c2-1 4-1 6 0l6 3h5a2.5 2.5 0 0 1 0 5h-8" {...g} />
      <path d="M43 30l-7-3.5c-1.6-.8-3.2-.9-4.8-.4" {...g} /><path d="M5 30v9h4l9 3h8l17-9" {...g} />
    </>),
    future: (<>
      <path d="M24 43V22" {...g} /><path d="M24 30c-9 0-13-5-13-13 8 0 13 4 13 13Z" {...g} />
      <path d="M24 24c0-9 5-14 14-14 0 9-5 14-14 14Z" {...r} /><path d="M14 43h20" {...g} />
    </>),
    erasmus: (<>
      <circle cx="24" cy="24" r="15" {...g} /><ellipse cx="24" cy="24" rx="7" ry="15" {...g} /><path d="M9 24h30" {...g} />
      <path d="M11 31.5a15 15 0 0 0 26 0" {...r} />
      <path d="m39.5 6.5.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.5 2.1-.3Z" fill="var(--red)" stroke="none" />
    </>),
  }
  return <svg className={className} viewBox="0 0 48 48" aria-hidden="true">{body[theme]}</svg>
}
