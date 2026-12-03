import { PageHero } from '@/components/Blocks'
import { getDict, href, type Locale } from '@/lib/i18n'
import { PRIVACY } from '@/lib/privacy'

export default function Privacy({ lang }: { lang: Locale }) {
  const t = getDict(lang)
  return (
    <>
      <PageHero title={t.privacy.title} crumbs={[{ label: 'W3', href: href(lang) }, { label: t.privacy.title }]}>
        <p className="muted" style={{ marginTop: 'var(--space-s)' }}>{t.privacy.updated}: {t.privacy.updatedDate}</p>
      </PageHero>
      <section className="section">
        <div className="wrap">
          <div className="prose">
            {PRIVACY[lang].map(s => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p?.map((p, i) => <p key={i} style={{ marginTop: 'var(--space-s)' }}>{p}</p>)}
                {s.list && <ul style={{ marginTop: 'var(--space-s)' }}>{s.list.map((l, i) => <li key={i}>{l}</li>)}</ul>}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
