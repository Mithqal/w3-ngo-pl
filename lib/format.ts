import { DATE_LOCALE, type Locale } from './i18n'

// Dates are stored as Warsaw local time without an offset; format them as-is (UTC) so the server's zone never shifts them.
const asUTC = (iso: string) => new Date((iso.length <= 10 ? `${iso}T00:00` : iso) + 'Z')

export function fmtDate(lang: Locale, iso: string, opts: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' }) {
  return new Intl.DateTimeFormat(DATE_LOCALE[lang], { ...opts, timeZone: 'UTC' }).format(asUTC(iso))
}

export function fmtTime(lang: Locale, iso: string) {
  return new Intl.DateTimeFormat(DATE_LOCALE[lang], { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }).format(asUTC(iso))
}

export function fmtEventWhen(lang: Locale, start: string, end?: string) {
  const day = fmtDate(lang, start, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  const t = fmtTime(lang, start)
  if (!end) return `${day}, ${t}`
  if (end.slice(0, 10) === start.slice(0, 10)) return `${day}, ${t}–${fmtTime(lang, end)}`
  return `${day}, ${t} – ${fmtDate(lang, end)} ${fmtTime(lang, end)}`
}

/** Short badge parts for cards: day number and abbreviated month. */
export function dateBadge(lang: Locale, iso: string) {
  const d = asUTC(iso)
  return {
    day: String(d.getUTCDate()),
    month: new Intl.DateTimeFormat(DATE_LOCALE[lang], { month: 'short', timeZone: 'UTC' }).format(d).replace('.', ''),
  }
}

/** ISO 8601 with the correct Europe/Warsaw offset (CET/CEST), for structured data. */
export function warsawISO(local: string) {
  const guess = new Date(local + 'Z')
  const name = new Intl.DateTimeFormat('en', { timeZone: 'Europe/Warsaw', timeZoneName: 'longOffset' }).formatToParts(guess).find(p => p.type === 'timeZoneName')?.value || 'GMT+01:00'
  const off = name.replace('GMT', '') || '+00:00'
  return `${local}:00${off}`
}
