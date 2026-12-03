// Events, projects, news and partners. Phase 1 keeps content in code; the Phase 2 admin (CMS) will replace this file
// with an editable source using the same shapes. Items flagged `sample` are staging placeholders, not real W3 data.

import { THEMES, type Locale, type Theme } from './i18n'

type L<T = string> = Record<Locale, T>
export type Tint = 'red' | 'green' | 'cream'

export type Registration = { type: 'form' } | { type: 'link'; url: string } | { type: 'none' }

export interface EventItem {
  kind: 'event'
  id: string
  slug: L
  title: L
  summary: L
  body: L<string[]>
  theme: Theme
  start: string // ISO local time, Europe/Warsaw
  end?: string
  location: L
  fee?: L
  deadline?: string // ISO date
  registration: Registration
  image?: string
  tint: Tint
  sample?: boolean
}

export interface ProjectItem {
  kind: 'project'
  id: string
  slug: L
  title: L
  summary: L
  body: L<string[]>
  theme: Theme
  goal: L
  period: L
  partners?: string[]
  results?: L<string[]>
  ongoing: boolean
  image?: string
  tint: Tint
  sample?: boolean
}

export type NewsCategory = 'news' | 'report' | 'partnership' | 'project' | 'interview'
export interface NewsItem {
  kind: 'news'
  id: string
  slug: L
  title: L
  excerpt: L
  body: L<string[]>
  date: string
  category: NewsCategory
  image?: string
  tint: Tint
  sample?: boolean
}

export interface Partner { name: string; logo: string; url?: string }

const W = { pl: 'Warszawa', hu: 'Varsó', en: 'Warsaw' }
const venue = (place: L) => ({ pl: `${place.pl}, ${W.pl}`, hu: `${place.hu}, ${W.hu}`, en: `${place.en}, ${W.en}` })
const TBD = { pl: '[Miejsce do potwierdzenia]', hu: '[Helyszín egyeztetés alatt]', en: '[Venue to be confirmed]' }

export const EVENTS: EventItem[] = [
  {
    kind: 'event', id: 'friendship-day-2027', sample: true, theme: 'culture', tint: 'red',
    slug: { hu: 'magyar-lengyel-baratsag-napja-2027', pl: 'dzien-przyjazni-polsko-wegierskiej-2027', en: 'polish-hungarian-friendship-day-2027' },
    title: { hu: 'Magyar–lengyel barátság napja', pl: 'Dzień Przyjaźni Polsko-Węgierskiej', en: 'Polish–Hungarian Friendship Day' },
    summary: {
      hu: 'Koncert, néptánc és közös vacsora március 23. alkalmából.',
      pl: 'Koncert, tańce ludowe i wspólna kolacja z okazji 23 marca.',
      en: 'A concert, folk dancing and a shared dinner to mark 23 March.',
    },
    body: {
      hu: ['Március 23-án ünnepeljük a magyar–lengyel barátság napját. Az estén élő zene, táncház és közös vacsora várja a résztvevőket – családokat, barátokat és mindenkit, aki szereti a két nemzet kultúráját.', 'A program kétnyelvű (magyar és lengyel), gyerekekkel is szeretettel várunk.'],
      pl: ['23 marca świętujemy Dzień Przyjaźni Polsko-Węgierskiej. Na uczestników czekają muzyka na żywo, warsztaty tańca i wspólna kolacja – zapraszamy rodziny, przyjaciół i wszystkich, którzy lubią kulturę obu narodów.', 'Program jest dwujęzyczny (polski i węgierski), serdecznie zapraszamy także z dziećmi.'],
      en: ['On 23 March we celebrate Polish–Hungarian Friendship Day with live music, a folk-dance workshop and a shared dinner – for families, friends and anyone who loves the culture of both nations.', 'The programme is bilingual (Polish and Hungarian); children are very welcome.'],
    },
    start: '2027-03-23T18:00', end: '2027-03-23T22:00', location: venue(TBD),
    fee: { hu: '40 PLN (gyerekeknek ingyenes)', pl: '40 zł (dzieci bezpłatnie)', en: 'PLN 40 (free for children)' },
    deadline: '2027-03-16', registration: { type: 'form' },
  },
  {
    kind: 'event', id: 'language-workshop-jan-2027', sample: true, theme: 'future', tint: 'green',
    slug: { hu: 'magyar-nyelvi-es-kulturalis-muhely', pl: 'warsztaty-jezyka-i-kultury-wegierskiej', en: 'hungarian-language-and-culture-workshop' },
    title: { hu: 'Magyar nyelvi és kulturális műhely', pl: 'Warsztaty języka i kultury węgierskiej', en: 'Hungarian language and culture workshop' },
    summary: {
      hu: 'Játékos foglalkozás gyerekeknek és családoknak – mesék, dalok, kézművesség.',
      pl: 'Zabawowe zajęcia dla dzieci i rodzin – bajki, piosenki, rękodzieło.',
      en: 'Playful sessions for children and families – stories, songs and crafts.',
    },
    body: {
      hu: ['Havi rendszerességű foglalkozás magyarul beszélő vagy magyarul tanuló gyerekeknek. Mesék, dalok, mondókák és kézműves feladatok segítik a nyelv és a kultúra játékos megismerését.', 'A szülők számára közben kötetlen beszélgetés és kávé.'],
      pl: ['Comiesięczne zajęcia dla dzieci mówiących lub uczących się po węgiersku. Bajki, piosenki, wierszyki i prace plastyczne pomagają poznawać język i kulturę przez zabawę.', 'W tym czasie rodzice mogą porozmawiać przy kawie.'],
      en: ['Monthly sessions for children who speak or are learning Hungarian. Stories, songs, rhymes and crafts help them discover the language and culture through play.', 'Meanwhile, parents can chat over coffee.'],
    },
    start: '2027-01-23T10:00', end: '2027-01-23T12:00', location: venue(TBD),
    fee: { hu: 'Ingyenes', pl: 'Bezpłatnie', en: 'Free' }, registration: { type: 'form' },
  },
  {
    kind: 'event', id: 'carnival-2027', sample: true, theme: 'community', tint: 'cream',
    slug: { hu: 'farsangi-kozossegi-est-2027', pl: 'karnawalowy-wieczor-2027', en: 'carnival-community-evening-2027' },
    title: { hu: 'Farsangi közösségi est', pl: 'Karnawałowy wieczór wspólnoty', en: 'Carnival community evening' },
    summary: {
      hu: 'Fánk, pączki, zene és jelmezek – farsang magyar és lengyel módra.',
      pl: 'Fánk i pączki, muzyka i przebrania – karnawał po węgiersku i po polsku.',
      en: 'Fánk and pączki, music and costumes – carnival the Hungarian and Polish way.',
    },
    body: {
      hu: ['Közösen búcsúztatjuk a telet: magyar fánk és lengyel pączki, zene, tánc és jelmezverseny gyerekeknek és felnőtteknek.', 'Hozd el a családod és a barátaidat!'],
      pl: ['Wspólnie żegnamy zimę: węgierskie fánk i polskie pączki, muzyka, taniec i konkurs przebrań dla dzieci i dorosłych.', 'Przyjdź z rodziną i przyjaciółmi!'],
      en: ['Let’s see winter off together: Hungarian fánk and Polish pączki, music, dancing and a costume contest for children and adults.', 'Bring your family and friends!'],
    },
    start: '2027-02-13T17:00', end: '2027-02-13T21:00', location: venue(TBD),
    registration: { type: 'form' },
  },
  {
    kind: 'event', id: 'volunteer-meetup-2027', sample: true, theme: 'volunteering', tint: 'green',
    slug: { hu: 'onkentes-talalkozo-2027-januar', pl: 'spotkanie-wolontariuszy-styczen-2027', en: 'volunteer-meetup-january-2027' },
    title: { hu: 'Önkéntes találkozó', pl: 'Spotkanie wolontariuszy', en: 'Volunteer meet-up' },
    summary: {
      hu: 'Ismerd meg a csapatot, és találd meg, miben segítenél szívesen.',
      pl: 'Poznaj zespół i sprawdź, w czym chcesz pomóc.',
      en: 'Meet the team and find out how you’d like to help.',
    },
    body: {
      hu: ['Kötetlen találkozó mindazoknak, akik önkéntesként bekapcsolódnának a W3 munkájába: rendezvényszervezés, fordítás, kommunikáció, fotózás.', 'Bemutatjuk az idei terveinket, és közösen gondoljuk végig, ki miben tud részt venni.'],
      pl: ['Nieformalne spotkanie dla osób, które chcą zaangażować się w działalność W3 jako wolontariusze: organizacja wydarzeń, tłumaczenia, komunikacja, fotografia.', 'Przedstawimy plany na ten rok i wspólnie zastanowimy się, kto w czym może pomóc.'],
      en: ['An informal meet-up for anyone who would like to volunteer with W3: event organisation, translation, communication, photography.', 'We’ll share this year’s plans and work out together who can help with what.'],
    },
    start: '2027-01-16T16:00', end: '2027-01-16T18:00', location: venue(TBD),
    fee: { hu: 'Ingyenes', pl: 'Bezpłatnie', en: 'Free' }, registration: { type: 'form' },
  },
  {
    kind: 'event', id: 'st-martin-2026', sample: true, theme: 'community', tint: 'red',
    slug: { hu: 'marton-napi-kozossegi-est-2026', pl: 'wieczor-swietego-marcina-2026', en: 'st-martins-day-evening-2026' },
    title: { hu: 'Márton-napi közösségi est', pl: 'Wieczór świętego Marcina', en: 'St Martin’s Day evening' },
    summary: {
      hu: 'Libalakoma, rogale świętomarcińskie és lampionos felvonulás.',
      pl: 'Gęsina, rogale świętomarcińskie i pochód z lampionami.',
      en: 'Goose feast, St Martin’s croissants and a lantern walk.',
    },
    body: {
      hu: ['Márton napját mindkét országban ünneplik – mi közösen tettük: magyar libalakomával, poznańi rogale świętomarcińskie-vel és lampionos felvonulással a gyerekekkel.'],
      pl: ['Dzień św. Marcina świętuje się w obu krajach – my zrobiliśmy to razem: z węgierską gęsiną, poznańskimi rogalami świętomarcińskimi i pochodem z lampionami.'],
      en: ['St Martin’s Day is celebrated in both countries – so we celebrated together, with a Hungarian goose feast, Poznań-style St Martin’s croissants and a lantern walk with the children.'],
    },
    start: '2026-11-11T17:00', end: '2026-11-11T20:00', location: venue(TBD), registration: { type: 'none' },
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    kind: 'project', id: 'youth-exchange', sample: true, theme: 'erasmus', tint: 'green', ongoing: true,
    slug: { hu: 'ifjusagi-csereprogram', pl: 'wymiana-mlodziezowa', en: 'youth-exchange' },
    title: { hu: 'Ifjúsági csereprogram', pl: 'Wymiana młodzieżowa', en: 'Youth exchange' },
    summary: {
      hu: 'Magyar és lengyel fiatalok közös projektje Erasmus+ támogatással (pályázat előkészítés alatt).',
      pl: 'Wspólny projekt młodzieży węgierskiej i polskiej w ramach Erasmus+ (wniosek w przygotowaniu).',
      en: 'A joint project for Hungarian and Polish young people under Erasmus+ (application in preparation).',
    },
    body: {
      hu: ['A csereprogram során magyar és lengyel fiatalok egy hétig közösen dolgoznak kulturális, közösségi és fenntarthatósági témákon, workshopokon, kirándulásokon és közös alkotómunkában.'],
      pl: ['Podczas wymiany młodzież z Węgier i Polski przez tydzień pracuje razem nad tematami kultury, wspólnoty i zrównoważonego rozwoju – w warsztatach, na wycieczkach i we wspólnej pracy twórczej.'],
      en: ['During the exchange, young people from Hungary and Poland spend a week working together on culture, community and sustainability – through workshops, trips and creative work.'],
    },
    goal: {
      hu: 'Személyes kapcsolatok, nyelvi és interkulturális készségek fejlesztése 16–25 éves fiatalok körében.',
      pl: 'Rozwój osobistych relacji oraz kompetencji językowych i międzykulturowych młodzieży w wieku 16–25 lat.',
      en: 'Building personal ties and language and intercultural skills among young people aged 16–25.',
    },
    period: { hu: '2027 (tervezett)', pl: '2027 (planowany)', en: '2027 (planned)' },
    partners: ['[Partnerszervezet Magyarországról]'],
  },
  {
    kind: 'project', id: 'family-network', sample: true, theme: 'community', tint: 'cream', ongoing: true,
    slug: { hu: 'magyar-lengyel-csaladok-halozata', pl: 'siec-rodzin-polsko-wegierskich', en: 'hungarian-polish-families-network' },
    title: { hu: 'Magyar–lengyel családok hálózata', pl: 'Sieć rodzin polsko-węgierskich', en: 'Hungarian–Polish families network' },
    summary: {
      hu: 'Rendszeres találkozók, tapasztalatcsere és kétnyelvű programok vegyes családoknak.',
      pl: 'Regularne spotkania, wymiana doświadczeń i dwujęzyczne zajęcia dla rodzin mieszanych.',
      en: 'Regular meet-ups, shared experience and bilingual activities for mixed families.',
    },
    body: {
      hu: ['A hálózat célja, hogy a Lengyelországban élő magyar és magyar–lengyel családok segítséget, barátokat és közösséget találjanak – az első hónapok nehézségeitől a kétnyelvű gyereknevelésig.'],
      pl: ['Celem sieci jest pomoc rodzinom węgierskim i polsko-węgierskim w Polsce w znalezieniu wsparcia, przyjaciół i wspólnoty – od trudności pierwszych miesięcy po dwujęzyczne wychowanie dzieci.'],
      en: ['The network helps Hungarian and Hungarian–Polish families in Poland find support, friends and community – from the first months in a new country to raising bilingual children.'],
    },
    goal: {
      hu: 'Befogadó, támogató közösség építése a Lengyelországban élő családok számára.',
      pl: 'Budowanie otwartej, wspierającej wspólnoty dla rodzin mieszkających w Polsce.',
      en: 'Building a welcoming, supportive community for families living in Poland.',
    },
    period: { hu: '2026 óta, folyamatos', pl: 'od 2026, na bieżąco', en: 'Since 2026, ongoing' },
  },
]

export const NEWS: NewsItem[] = [
  {
    kind: 'news', id: 'founded', category: 'news', date: '2026-10-01', tint: 'cream', sample: true,
    slug: { hu: 'megalakult-a-wiosenny-wiatr-wieje-egyesulet', pl: 'powstalo-stowarzyszenie-wiosenny-wiatr-wieje', en: 'wiosenny-wiatr-wieje-association-founded' },
    title: { hu: 'Megalakult a Wiosenny Wiatr Wieje Egyesület', pl: 'Powstało Stowarzyszenie Wiosenny Wiatr Wieje', en: 'The Wiosenny Wiatr Wieje association is founded' },
    excerpt: {
      hu: 'Bemutatjuk alapító tagjainkat és az első évünk céljait.',
      pl: 'Przedstawiamy członków założycieli i cele na pierwszy rok.',
      en: 'Meet our founding members and our goals for the first year.',
    },
    body: {
      hu: ['2026-ban Varsóban hivatalosan is megalakult a W3. Az egyesület néhány Lengyelországban élő magyar kezdeményezésére jött létre, akik már korábban is szerveztek közös találkozókat és kulturális programokat.', 'Első évünkben rendszeres közösségi eseményeket, gyerekprogramokat és partnerségeket tervezünk.'],
      pl: ['W 2026 roku w Warszawie oficjalnie powstało W3. Stowarzyszenie założyło kilkoro Węgrów mieszkających w Polsce, którzy już wcześniej organizowali wspólne spotkania i wydarzenia kulturalne.', 'W pierwszym roku planujemy regularne wydarzenia społeczne, zajęcia dla dzieci i nowe partnerstwa.'],
      en: ['W3 was officially founded in Warsaw in 2026, on the initiative of a few Hungarians living in Poland who had already been organising meet-ups and cultural events together.', 'In our first year we are planning regular community events, children’s activities and new partnerships.'],
    },
  },
  {
    kind: 'news', id: 'st-martin-report', category: 'report', date: '2026-11-14', tint: 'red', sample: true,
    slug: { hu: 'beszamolo-marton-napi-est', pl: 'relacja-wieczor-swietego-marcina', en: 'report-st-martins-day-evening' },
    title: { hu: 'Beszámoló: Márton-napi közösségi est', pl: 'Relacja: wieczór świętego Marcina', en: 'Report: St Martin’s Day evening' },
    excerpt: {
      hu: 'Több mint ötven vendég, lampionok és két ország Márton-napi hagyományai.',
      pl: 'Ponad pięćdziesięciu gości, lampiony i tradycje św. Marcina z dwóch krajów.',
      en: 'Over fifty guests, lanterns and St Martin’s traditions from two countries.',
    },
    body: {
      hu: ['Köszönjük mindenkinek, aki eljött a Márton-napi estünkre! A vacsora után a gyerekekkel lampionos felvonuláson vettünk részt.'],
      pl: ['Dziękujemy wszystkim, którzy przyszli na nasz wieczór św. Marcina! Po kolacji wyruszyliśmy z dziećmi na pochód z lampionami.'],
      en: ['Thank you to everyone who came to our St Martin’s evening! After dinner we set off with the children on a lantern walk.'],
    },
  },
  {
    kind: 'news', id: 'partnership', category: 'partnership', date: '2026-11-28', tint: 'green', sample: true,
    slug: { hu: 'uj-partnerseg', pl: 'nowe-partnerstwo', en: 'new-partnership' },
    title: { hu: '[Hír címe: új partnerség vagy pályázat]', pl: '[Tytuł: nowe partnerstwo lub grant]', en: '[Headline: new partnership or grant]' },
    excerpt: {
      hu: '[Rövid, kétsoros összefoglaló a hírről.]',
      pl: '[Krótkie, dwuzdaniowe podsumowanie.]',
      en: '[A short, two-line summary of the story.]',
    },
    body: {
      hu: ['[A hír szövege – a Phase 2 adminfelületen szerkeszthető.]'],
      pl: ['[Treść aktualności – edytowalna w panelu administracyjnym w fazie 2.]'],
      en: ['[Story text – editable in the Phase 2 admin.]'],
    },
  },
]

/** Only real, approved partner logos (brief). Empty until the association supplies them. */
export const PARTNERS: Partner[] = []

// ---------- helpers ----------

const todayISO = () => new Date().toLocaleString('sv-SE', { timeZone: 'Europe/Warsaw' }).slice(0, 16).replace(' ', 'T')

export const isPast = (e: EventItem) => (e.end || e.start) < todayISO()
export const upcomingEvents = () => EVENTS.filter(e => !isPast(e)).sort((a, b) => a.start.localeCompare(b.start))
export const pastEvents = () => EVENTS.filter(isPast).sort((a, b) => b.start.localeCompare(a.start))
export const latestNews = (n = 3) => [...NEWS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n)

export const programItems = () => [...EVENTS, ...PROJECTS]
export const findProgram = (lang: Locale, slug: string) => programItems().find(i => i.slug[lang] === slug)
export const findNews = (lang: Locale, slug: string) => NEWS.find(i => i.slug[lang] === slug)

export const themeOk = (t: string): t is Theme => (THEMES as readonly string[]).includes(t)
