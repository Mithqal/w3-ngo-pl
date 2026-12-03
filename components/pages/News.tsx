import { PageHero } from '@/components/Blocks'
import { NewsCard } from '@/components/Cards'
import { NEWS } from '@/lib/content'
import { getDict, href, type Locale } from '@/lib/i18n'

export default function News({ lang }: { lang: Locale }) {
  const t = getDict(lang)
  const items = [...NEWS].sort((a, b) => b.date.localeCompare(a.date))
  return (
    <>
      <PageHero eyebrow={t.news.eyebrow} title={t.news.title} lead={t.news.intro} crumbs={[{ label: 'W3', href: href(lang) }, { label: t.nav.news }]} />
      <section className="section">
        <div className="wrap grid grid-3">{items.map(n => <NewsCard key={n.id} n={n} lang={lang} />)}</div>
      </section>
    </>
  )
}
