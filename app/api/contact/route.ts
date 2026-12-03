// Form endpoint for contact, join and event registration. Validates the request and emails it to the association via
// Resend (reply-to = the sender), then sends the sender a short confirmation in their language.
// Environment (see .env.example):
//   RESEND_API_KEY  Resend API key (Vercel → Settings → Environment Variables, or the Resend integration)
//   CONTACT_TO      inbox receiving submissions          (default kontakt@w3ngo.pl)
//   CONTACT_FROM    sender on a Resend-verified domain    (default "Wiosenny Wiatr Wieje <noreply@w3ngo.pl>")
// No database in Phase 1: email is the record. Returns 503 if Resend is not configured, so the form shows the direct address.

import { EVENTS } from '@/lib/content'
import { ROLES, TOPICS } from '@/lib/forms'
import { getDict, isLocale, type Locale } from '@/lib/i18n'
import { fmtEventWhen } from '@/lib/format'
import { CONTACT_EMAIL } from '@/lib/site'

const TO = process.env.CONTACT_TO || CONTACT_EMAIL
const FROM = process.env.CONTACT_FROM || 'Wiosenny Wiatr Wieje <noreply@w3ngo.pl>'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MIN_FILL_MS = 2500

const hits = new Map<string, number[]>()
function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter(t => now - t < 10 * 60_000)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > 5
}

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().replace(/[\r\n]+/g, max > 200 ? '\n' : ' ').slice(0, max) : '')
const json = (body: unknown, status = 200) => Response.json(body, { status })

async function send(key: string, payload: Record<string, unknown>) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`)
}

const CONFIRM: Record<Locale, { subject: Record<string, string>; body: (name: string, what: string) => string }> = {
  hu: {
    subject: { contact: 'Megkaptuk az üzeneted – W3', join: 'Megkaptuk a jelentkezésed – W3', event: 'Megkaptuk a jelentkezésed' },
    body: (n, w) => `Kedves ${n}!\n\nKöszönjük, hogy írtál a Wiosenny Wiatr Wieje egyesületnek. ${w}Hamarosan válaszolunk.\n\nSzeretettel:\nW3 – Wiosenny Wiatr Wieje\n${CONTACT_EMAIL}`,
  },
  pl: {
    subject: { contact: 'Otrzymaliśmy Twoją wiadomość – W3', join: 'Otrzymaliśmy Twoje zgłoszenie – W3', event: 'Otrzymaliśmy Twoje zgłoszenie' },
    body: (n, w) => `Dzień dobry, ${n}!\n\nDziękujemy za wiadomość do stowarzyszenia Wiosenny Wiatr Wieje. ${w}Wkrótce odpowiemy.\n\nSerdecznie pozdrawiamy\nW3 – Wiosenny Wiatr Wieje\n${CONTACT_EMAIL}`,
  },
  en: {
    subject: { contact: 'We received your message – W3', join: 'We received your application – W3', event: 'We received your registration' },
    body: (n, w) => `Dear ${n},\n\nThank you for writing to the Wiosenny Wiatr Wieje association. ${w}We will get back to you soon.\n\nWarm regards,\nW3 – Wiosenny Wiatr Wieje\n${CONTACT_EMAIL}`,
  },
}

export async function POST(request: Request) {
  let data: Record<string, unknown>
  try { data = await request.json() } catch { return json({ ok: false, error: 'invalid' }, 400) }

  // Honeypot / too-fast submit: pretend success so a bot learns nothing.
  const startedAt = Number(data.startedAt)
  if (clean(data.website, 200) || !startedAt || Date.now() - startedAt < MIN_FILL_MS) return json({ ok: true })

  const kind = data.kind === 'join' || data.kind === 'event' ? data.kind : 'contact'
  const lang: Locale = typeof data.lang === 'string' && isLocale(data.lang) ? data.lang : 'pl'
  const event = kind === 'event' ? EVENTS.find(e => e.id === data.eventId) : undefined
  const m = {
    name: clean(data.name, 100),
    email: clean(data.email, 160),
    phone: clean(data.phone, 40),
    org: clean(data.org, 120),
    message: clean(data.message, 3000),
    topic: (TOPICS as readonly string[]).includes(data.topic as string) ? (data.topic as string) : '',
    roles: Array.isArray(data.roles) ? [...new Set(data.roles.filter((r): r is string => typeof r === 'string' && (ROLES as readonly string[]).includes(r)))] : [],
    participants: Math.min(Math.max(Math.round(Number(data.participants) || 1), 1), 20),
  }
  const fields: string[] = []
  if (m.name.length < 2) fields.push('name')
  if (!EMAIL_RE.test(m.email)) fields.push('email')
  if (kind === 'contact' && m.message.length < 2) fields.push('message')
  if (kind === 'join' && m.roles.length === 0) fields.push('roles')
  if (kind === 'event' && !event) fields.push('event')
  if (data.consent !== true) fields.push('consent')
  if (fields.length) return json({ ok: false, error: 'invalid', fields }, 422)

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (limited(ip)) return json({ ok: false, error: 'rate_limited' }, 429)

  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.error('[contact] RESEND_API_KEY is not set; nothing sent')
    return json({ ok: false, error: 'not_configured' }, 503)
  }

  // Internal notification is always in Polish + Hungarian labels so any board member can read it.
  const hu = getDict('hu').form
  const label = { contact: 'Kapcsolat / Kontakt', join: 'Csatlakozás / Dołącz', event: 'Jelentkezés / Zgłoszenie' }[kind]
  const rows: [string, string][] = [
    ['Típus / Typ', label],
    ...(event ? [['Esemény / Wydarzenie', `${event.title.hu} — ${fmtEventWhen('hu', event.start, event.end)}`] as [string, string]] : []),
    ['Név / Imię', m.name],
    ['E-mail', m.email],
    ...(m.phone ? [['Telefon', m.phone] as [string, string]] : []),
    ...(m.org ? [['Szervezet / Organizacja', m.org] as [string, string]] : []),
    ...(m.topic ? [['Tárgy / Temat', hu.topics[m.topic as keyof typeof hu.topics]] as [string, string]] : []),
    ...(m.roles.length ? [['Szerep / Rola', m.roles.map(r => hu.roles[r as keyof typeof hu.roles]).join(', ')] as [string, string]] : []),
    ...(kind === 'event' ? [['Résztvevők / Uczestnicy', String(m.participants)] as [string, string]] : []),
    ['Üzenet / Wiadomość', m.message || '–'],
    ['Nyelv / Język', lang.toUpperCase()],
    ['Beérkezett / Otrzymano', new Date().toLocaleString('pl-PL', { timeZone: 'Europe/Warsaw' })],
  ]
  const html = `<h2 style="font-family:Georgia,serif;color:#24472F;font-weight:500">${esc(label)} — W3</h2>
<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#6b6b6b;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0;color:#3B3B3B;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join('')}</table>`
  const subjectWhat = event ? event.title.hu : m.topic ? hu.topics[m.topic as keyof typeof hu.topics] : label

  try {
    await send(key, {
      from: FROM, to: [TO], reply_to: m.email,
      subject: `[W3] ${subjectWhat}: ${m.name}`,
      html, text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
    })
  } catch (e) {
    console.error('[contact] notification failed', e)
    return json({ ok: false, error: 'send_failed' }, 502)
  }

  // Confirmation to the sender; a failure here does not fail the request.
  const c = CONFIRM[lang]
  const what = event ? `${getDict(lang).form.eventLabel}: ${event.title[lang]} (${fmtEventWhen(lang, event.start, event.end)}). ` : ''
  await send(key, {
    from: FROM, to: [m.email], reply_to: TO,
    subject: event ? `${c.subject.event}: ${event.title[lang]}` : c.subject[kind],
    text: c.body(m.name, what),
  }).catch(e => console.error('[contact] confirmation failed', e))

  return json({ ok: true })
}
