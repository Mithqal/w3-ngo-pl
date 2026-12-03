import Shell from '@/components/Shell'
import { DEFAULT_LOCALE, getDict } from '@/lib/i18n'

// Shown for unknown sub-pages; the language comes from the layout's <html lang>, so the copy uses the default locale.
export default function NotFound() {
  const lang = DEFAULT_LOCALE
  const t = getDict(lang)
  return (
    <Shell lang={lang}>
      <section className="wrap nf">
        <p className="eyebrow">404</p>
        <h1 className="h2">{t.notFound.title}</h1>
        <p>{t.notFound.text}</p>
        <a className="btn btn-green" href={`/${lang}`}>{t.notFound.home}</a>
      </section>
    </Shell>
  )
}
