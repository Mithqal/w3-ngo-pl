import { PageHero, SupportBand } from '@/components/Blocks'
import { EventCard, ProjectCard } from '@/components/Cards'
import ProgramFilter from '@/components/ProgramFilter'
import { PROJECTS, pastEvents, upcomingEvents } from '@/lib/content'
import { getDict, href, THEMES, type Locale, type Theme } from '@/lib/i18n'

const missing = (items: { theme: Theme }[]) => THEMES.filter(t => !items.some(i => i.theme === t)).join(' ')

export default function Programs({ lang }: { lang: Locale }) {
  const t = getDict(lang)
  const p = t.programs
  const upcoming = upcomingEvents()
  const past = pastEvents()
  const ongoing = [...PROJECTS].sort((a, b) => Number(b.ongoing) - Number(a.ongoing))
  const Empty = ({ items }: { items: { theme: Theme }[] }) => <p className="empty empty-for" data-empty-for={missing(items)}>{p.none}</p>

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={p.intro} crumbs={[{ label: 'W3', href: href(lang) }, { label: t.nav.programs }]} />
      <section className="section">
        <div className="wrap">
          <ProgramFilter themes={THEMES} labels={t.themes} allLabel={p.allThemes} groupLabel={p.filter}>
            <div className="block" id="upcoming">
              <h2 className="sub-h">{p.upcoming}</h2>
              {upcoming.length ? (
                <div className="grid grid-4">{upcoming.map(e => <div key={e.id} data-theme={e.theme}><EventCard e={e} lang={lang} /></div>)}</div>
              ) : <p className="empty">{t.home.noUpcoming}</p>}
              {upcoming.length > 0 && <Empty items={upcoming} />}
            </div>
            <div className="block" id="projects">
              <h2 className="sub-h">{p.projects}</h2>
              <div className="grid grid-4">{ongoing.map(pr => <div key={pr.id} data-theme={pr.theme}><ProjectCard p={pr} lang={lang} /></div>)}</div>
              <Empty items={ongoing} />
            </div>
            {past.length > 0 && (
              <div className="block" id="archive">
                <h2 className="sub-h">{p.archive}</h2>
                <div className="grid grid-4">{past.map(e => <div key={e.id} data-theme={e.theme}><EventCard e={e} lang={lang} /></div>)}</div>
                <Empty items={past} />
              </div>
            )}
          </ProgramFilter>
        </div>
      </section>
      <SupportBand lang={lang} />
    </>
  )
}
