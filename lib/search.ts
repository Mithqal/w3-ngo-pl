import { NEWS, programItems } from './content'
import { PAGES, getDict, href, type Locale } from './i18n'

export interface SearchEntry { type: 'page' | 'event' | 'project' | 'news'; title: string; text: string; url: string }

/** Small per-language index rendered into the page and searched in the browser (no server, works on static hosting). */
export function searchIndex(lang: Locale): SearchEntry[] {
  const t = getDict(lang)
  const pageText: Record<(typeof PAGES)[number], string> = {
    about: [t.about.tagline, ...t.about.intro, t.about.missionTitle, t.about.teamTitle, ...t.about.team.map(m => m.name)].join(' '),
    programs: t.programs.intro,
    news: t.news.intro,
    join: [t.join.intro, ...t.join.audiences.map(a => a.h)].join(' '),
    contact: t.contact.intro,
    support: t.support.intro,
    privacy: t.privacy.metaDescription,
  }
  return [
    ...PAGES.map(k => ({ type: 'page' as const, title: t.nav[k], text: pageText[k], url: href(lang, k) })),
    ...programItems().map(i => ({
      type: i.kind,
      title: i.title[lang],
      text: [i.summary[lang], ...i.body[lang], t.themes[i.theme]].join(' '),
      url: href(lang, 'programs', i.slug[lang]),
    })),
    ...NEWS.map(n => ({ type: 'news' as const, title: n.title[lang], text: [n.excerpt[lang], ...n.body[lang]].join(' '), url: href(lang, 'news', n.slug[lang]) })),
  ]
}
