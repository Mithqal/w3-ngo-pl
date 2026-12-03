'use client'

import { useRef, useState } from 'react'
import type { Dict, Locale } from '@/lib/i18n'
import { ROLES, TOPICS, type FormKind } from '@/lib/forms'

type Field = 'name' | 'email' | 'message' | 'roles' | 'consent'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** One form for contact, join and event registration. Posts to /api/contact, which emails the association via Resend. */
export default function ContactForm({ kind, f, lang, contact, privacyHref, event }: {
  kind: FormKind; f: Dict['form']; lang: Locale; contact: string; privacyHref: string; event?: { id: string; title: string }
}) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error' | 'rate'>('idle')
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({})
  const startedAt = useRef(Date.now())
  const id = (n: string) => `${kind}-${n}`

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    const s = (k: string) => String(fd.get(k) || '').trim()
    const data = {
      kind, lang,
      name: s('name'), email: s('email'), phone: s('phone'), org: s('org'), message: s('message'),
      topic: s('topic'), roles: fd.getAll('roles').map(String), participants: Number(fd.get('participants') || 0) || undefined,
      eventId: event?.id, consent: fd.get('consent') === 'on', website: s('website'), startedAt: startedAt.current,
    }
    const errs: Partial<Record<Field, boolean>> = {}
    if (data.name.length < 2) errs.name = true
    if (!EMAIL_RE.test(data.email)) errs.email = true
    if (kind === 'contact' && data.message.length < 2) errs.message = true
    if (kind === 'join' && data.roles.length === 0) errs.roles = true
    if (!data.consent) errs.consent = true
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setState('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (res.ok) return setState('done')
      setState(res.status === 429 ? 'rate' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <div className="form-done" role="status" tabIndex={-1} ref={el => el?.focus()}>
        <h3>{f.doneTitle}</h3>
        <p>{f.done}</p>
      </div>
    )
  }

  const err = (k: Field, msg: string) => (errors[k] ? <span className="err" id={id(`err-${k}`)}>{msg}</span> : null)
  const a11y = (k: Field) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? id(`err-${k}`) : undefined })
  const opt = <span className="opt"> ({f.optional})</span>
  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {hasErrors && <p className="form-summary" role="alert">{f.errors.summary}</p>}
      {event && (
        <p className="form-event"><span>{f.eventLabel}:</span> <strong>{event.title}</strong></p>
      )}
      <div className="form-row">
        <div className="field" data-invalid={!!errors.name}>
          <label htmlFor={id('name')}>{f.name}</label>
          <input id={id('name')} name="name" autoComplete="name" required maxLength={100} {...a11y('name')} />
          {err('name', f.errors.name)}
        </div>
        <div className="field" data-invalid={!!errors.email}>
          <label htmlFor={id('email')}>{f.email}</label>
          <input id={id('email')} name="email" type="email" inputMode="email" autoComplete="email" required maxLength={160} {...a11y('email')} />
          {err('email', f.errors.email)}
        </div>
      </div>

      {kind === 'contact' && (
        <div className="field">
          <label htmlFor={id('topic')}>{f.subject}</label>
          <select id={id('topic')} name="topic" defaultValue="general">
            {TOPICS.map(k => <option key={k} value={k}>{f.topics[k]}</option>)}
          </select>
        </div>
      )}

      {kind !== 'contact' && (
        <div className="form-row">
          <div className="field">
            <label htmlFor={id('phone')}>{f.phone}{opt}</label>
            <input id={id('phone')} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={40} />
          </div>
          {kind === 'join' ? (
            <div className="field">
              <label htmlFor={id('org')}>{f.org}{opt}</label>
              <input id={id('org')} name="org" autoComplete="organization" maxLength={120} />
            </div>
          ) : (
            <div className="field">
              <label htmlFor={id('participants')}>{f.participants}</label>
              <input id={id('participants')} name="participants" type="number" inputMode="numeric" min={1} max={20} defaultValue={1} />
            </div>
          )}
        </div>
      )}

      {kind === 'join' && (
        <fieldset className="field chips" data-invalid={!!errors.roles} aria-describedby={errors.roles ? id('err-roles') : undefined}>
          <legend>{f.role}</legend>
          <div className="chip-row">
            {ROLES.map((r, i) => (
              <label className="chip" key={r}>
                <input type="checkbox" name="roles" value={r} aria-invalid={i === 0 ? !!errors.roles : undefined} />
                <span>{f.roles[r]}</span>
              </label>
            ))}
          </div>
          {err('roles', f.errors.role)}
        </fieldset>
      )}

      <div className="field" data-invalid={!!errors.message}>
        <label htmlFor={id('message')}>{f.message}{kind !== 'contact' && opt}</label>
        <textarea id={id('message')} name="message" maxLength={3000} rows={kind === 'contact' ? 6 : 4} required={kind === 'contact'} {...a11y('message')} />
        {err('message', f.errors.message)}
      </div>

      <div className="hp" aria-hidden="true">
        <label htmlFor={id('website')}>Website</label>
        <input id={id('website')} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field" data-invalid={!!errors.consent}>
        <label className="consent">
          <input type="checkbox" name="consent" required {...a11y('consent')} />
          <span>{f.consent} <a href={privacyHref} target="_blank" rel="noopener">{f.privacyLink}</a></span>
        </label>
        {err('consent', f.errors.consent)}
      </div>

      <div>
        <button className="btn btn-red" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? f.sending : kind === 'event' ? f.submitRegister : f.submit}
        </button>
      </div>
      <p className="form-status" role="alert" aria-live="assertive">
        {state === 'error' && <>{f.errors.generic} <a href={`mailto:${contact}`}>{contact}</a></>}
        {state === 'rate' && f.errors.rate}
      </p>
    </form>
  )
}
