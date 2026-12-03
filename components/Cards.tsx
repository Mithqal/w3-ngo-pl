import type { EventItem, NewsItem, ProjectItem } from '@/lib/content'
import { isPast } from '@/lib/content'
import { dateBadge, fmtDate, fmtTime } from '@/lib/format'
import { getDict, href, type Locale } from '@/lib/i18n'
import { STAGING } from '@/lib/site'
import Photo from './Photo'
import { Arrow, Pin } from './Icons'

const Sample = ({ lang }: { lang: Locale }) => (STAGING ? <span className="tag tag-sample">{getDict(lang).sample}</span> : null)

export function EventCard({ e, lang, headingLevel = 3 }: { e: EventItem; lang: Locale; headingLevel?: 2 | 3 }) {
  const t = getDict(lang)
  const b = dateBadge(lang, e.start)
  const H = `h${headingLevel}` as 'h3'
  return (
    <article className={`card${isPast(e) ? ' card-past' : ''}`}>
      <div className="card-media">
        <Photo src={e.image} alt={e.title[lang]} label={t.common.photo} tint={e.tint} ratio="16 / 10" sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 25vw" />
        <span className="date-badge" aria-hidden="true"><b>{b.day}</b>{b.month}</span>
      </div>
      <div className="card-body">
        <p className="card-meta">
          <time dateTime={e.start}>{fmtDate(lang, e.start)}, {fmtTime(lang, e.start)}</time>
          <span aria-hidden="true"> · </span>{t.themes[e.theme]}
        </p>
        <H className="card-title"><a href={href(lang, 'programs', e.slug[lang])} className="stretched">{e.title[lang]}</a></H>
        <p className="card-text">{e.summary[lang]}</p>
        <p className="card-place"><Pin className="ic" />{e.location[lang]}</p>
        <Sample lang={lang} />
      </div>
    </article>
  )
}

export function ProjectCard({ p, lang }: { p: ProjectItem; lang: Locale }) {
  const t = getDict(lang)
  return (
    <article className="card">
      <div className="card-media">
        <Photo src={p.image} alt={p.title[lang]} label={t.common.photo} tint={p.tint} ratio="16 / 10" sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 25vw" />
      </div>
      <div className="card-body">
        <p className="card-meta"><span className="accent">{t.programs.project.type}</span><span aria-hidden="true"> · </span>{t.themes[p.theme]}</p>
        <h3 className="card-title"><a href={href(lang, 'programs', p.slug[lang])} className="stretched">{p.title[lang]}</a></h3>
        <p className="card-text">{p.summary[lang]}</p>
        <p className="card-place">{p.period[lang]}</p>
        <Sample lang={lang} />
      </div>
    </article>
  )
}

export function NewsCard({ n, lang }: { n: NewsItem; lang: Locale }) {
  const t = getDict(lang)
  return (
    <article className="card card-flat">
      <div className="card-media">
        <Photo src={n.image} alt={n.title[lang]} label={t.common.photo} tint={n.tint} ratio="16 / 9" sizes="(max-width: 900px) 100vw, 33vw" />
      </div>
      <div className="card-body">
        <p className="card-meta"><time dateTime={n.date}>{fmtDate(lang, n.date)}</time><span aria-hidden="true"> · </span>{t.news.categories[n.category]}</p>
        <h3 className="card-title"><a href={href(lang, 'news', n.slug[lang])} className="stretched">{n.title[lang]}</a></h3>
        <p className="card-text">{n.excerpt[lang]}</p>
        <span className="card-more" aria-hidden="true">{t.common.readMore} <Arrow className="ic" /></span>
        <Sample lang={lang} />
      </div>
    </article>
  )
}
