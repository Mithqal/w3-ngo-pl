// Languages, localized URLs and all interface copy (HU / PL / EN).
// Hungarian texts of the About page are the approved final copy from the brief; PL and EN are translations
// prepared for staging and still need native review (brief, section 9).

export const LOCALES = ['pl', 'hu', 'en'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'pl'
export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v)

export const OG_LOCALE: Record<Locale, string> = { pl: 'pl_PL', hu: 'hu_HU', en: 'en_GB' }
export const DATE_LOCALE: Record<Locale, string> = { pl: 'pl-PL', hu: 'hu-HU', en: 'en-GB' }

export const PAGES = ['about', 'programs', 'news', 'join', 'contact', 'support', 'privacy'] as const
export type PageKey = (typeof PAGES)[number]

/** Localized, search-friendly slugs — the language switcher maps a page to its counterpart, never just to the home page. */
export const SLUGS: Record<Locale, Record<PageKey, string>> = {
  hu: { about: 'rolunk', programs: 'programok', news: 'hirek', join: 'csatlakozz', contact: 'kapcsolat', support: 'tamogass-minket', privacy: 'adatvedelem' },
  pl: { about: 'o-nas', programs: 'programy', news: 'aktualnosci', join: 'dolacz', contact: 'kontakt', support: 'wesprzyj-nas', privacy: 'polityka-prywatnosci' },
  en: { about: 'about', programs: 'programmes', news: 'news', join: 'join', contact: 'contact', support: 'support-us', privacy: 'privacy' },
}

export const pageFromSlug = (lang: Locale, slug: string) => PAGES.find(k => SLUGS[lang][k] === slug)

export function href(lang: Locale, page?: PageKey, item?: string) {
  if (!page) return `/${lang}`
  return `/${lang}/${SLUGS[lang][page]}${item ? `/${item}` : ''}`
}

export const THEMES = ['community', 'culture', 'volunteering', 'future', 'erasmus'] as const
export type Theme = (typeof THEMES)[number]

const hu = {
  langName: 'Magyar',
  meta: {
    title: 'Wiosenny Wiatr Wieje (W3) – magyar–lengyel egyesület Varsóban',
    description:
      'A W3 Lengyelországban működő magyar–lengyel nonprofit egyesület: kulturális, közösségi, oktatási és ifjúsági programok a Lengyelországban élő magyaroknak és a magyar kultúra iránt érdeklődő lengyeleknek.',
  },
  skip: 'Ugrás a tartalomra',
  nav: { about: 'Rólunk', programs: 'Programok', news: 'Hírek', join: 'Csatlakozz', contact: 'Kapcsolat', support: 'Támogass minket', privacy: 'Adatvédelem' },
  header: {
    main: 'Fő navigáció', home: 'Wiosenny Wiatr Wieje – főoldal', menuOpen: 'Menü megnyitása', menuClose: 'Menü bezárása',
    search: 'Keresés', language: 'Nyelv',
  },
  staging: 'Tesztverzió – a dátumok, képek és egyes tartalmak mintaadatok.',
  sample: 'Minta',
  common: {
    more: 'Tovább', all: 'Összes', back: 'Vissza', readMore: 'Elolvasom', details: 'Részletek', photo: 'Fotó helye',
    tbc: 'hamarosan', breadcrumb: 'Morzsamenü',
  },
  themes: { community: 'Közösség', culture: 'Kultúra', volunteering: 'Önkéntesség', future: 'Jövő', erasmus: 'Erasmus' } as Record<Theme, string>,
  home: {
    eyebrow: 'Magyar–lengyel nonprofit egyesület',
    title: 'Összekötjük a magyar és a lengyel közösségeket.',
    lead: 'Kulturális, oktatási és közösségi kezdeményezéseken keresztül erősítjük a két nemzet évszázados barátságát – Lengyelországban, a mindennapokban.',
    sub: 'Hiszünk abban, hogy a közös értékek, a kultúra és az emberi kapcsolatok erősebbé teszik közösségeinket.',
    ctaAbout: 'Ismerj meg minket', ctaPrograms: 'Programjaink',
    heroPhoto: 'Nyitókép: valódi fotó egy W3-eseményről',
    quote: '„Polak, Węgier – dwa bratanki”', quoteSub: 'Lengyel, magyar – két jó barát.',
    valuesLabel: 'Értékeink',
    upcomingEyebrow: 'Közelgő programjaink', upcomingTitle: 'Események, amelyek összekötnek bennünket', allPrograms: 'Összes program',
    noUpcoming: 'Hamarosan új programokat hirdetünk. Kövess minket a közösségi médiában!',
    aboutEyebrow: 'Rólunk', aboutTitle: 'Hidat építünk két nemzet között',
    aboutText: [
      'A WIOSENNY WIATR WIEJE (W3) egy Lengyelországban működő magyar–lengyel nonprofit egyesület, amelynek célja, hogy közelebb hozza egymáshoz a két országban élő embereket, közösségeket és kultúrákat.',
      'Számunkra a magyar–lengyel kapcsolat nem csupán közös történelmet és hagyományokat jelent, hanem élő, mindennapi kapcsolatokat is.',
    ],
    aboutPhoto: 'Csoportkép: a W3 csapata és önkéntesei',
    aboutCta: 'Ismerj meg minket', docsCta: 'Dokumentumok és átláthatóság',
    partnersTitle: 'Partnereink és támogatóink', partnerSlot: 'Partnerlogó',
    newsEyebrow: 'Hírek', newsTitle: 'Mi történt nálunk?', allNews: 'Összes hír',
  },
  supportBand: {
    title: 'Segíts, hogy több magyar–lengyel találkozás jöhessen létre.',
    text: 'Támogatásoddal kulturális, közösségi és oktatási programokat valósítunk meg, és új lehetőségeket teremtünk a magyar és lengyel közösségek együttműködésére.',
    cta: 'Támogass minket', join: 'Csatlakozz',
  },
  about: {
    metaTitle: 'Rólunk – magyar–lengyel egyesület Varsóban',
    metaDescription: 'Ismerd meg a WIOSENNY WIATR WIEJE (W3) egyesületet: történetünk, küldetésünk, értékeink és a csapat, amely a magyar–lengyel közösséget építi Lengyelországban.',
    eyebrow: 'Rólunk', title: 'WIOSENNY WIATR WIEJE', tagline: 'Egy közösség, amely összeköt.',
    intro: [
      'A WIOSENNY WIATR WIEJE (W3) egy Lengyelországban működő magyar–lengyel nonprofit egyesület, amelynek célja, hogy közelebb hozza egymáshoz a két országban élő embereket, közösségeket és kultúrákat.',
      'Történetünk néhány Lengyelországban élő magyar kezdeményezésére indult. Találkozókat, kulturális eseményeket és közös programokat szerveztünk, miközben egyre többen csatlakoztak hozzánk. Az együtt töltött idő, a közös élmények és az egymás iránti nyitottság révén fokozatosan közösséggé formálódtunk, és szerettünk volna ennek hivatalos keretet is adni. Így jött létre 2026-ban Varsóban a W3.',
    ],
    blocks: [
      {
        h: 'Mit képviselünk?',
        p: [
          'Számunkra a magyar–lengyel kapcsolat nem csupán közös történelmet és hagyományokat jelent, hanem élő, mindennapi kapcsolatokat is. Szeretnénk lehetőséget teremteni a találkozásra, a tapasztalatcserére, a közös tanulásra és az együttműködésre.',
          'Kulturális és közösségi eseményekkel, oktatási és ifjúsági programokkal, valamint civil és intézményi együttműködésekkel dolgozunk azon, hogy ezek a kapcsolatok tovább erősödjenek.',
        ],
      },
      {
        h: 'Milyen közösséget építünk?',
        p: [
          'Olyan nyitott és befogadó közösséget, ahol a Lengyelországban élő magyarok, a magyar–lengyel családok és a magyar kultúra iránt érdeklődő lengyelek egyaránt otthon érezhetik magukat.',
          'Hiszünk abban, hogy a közös élményekből valódi kapcsolatok születnek, és hogy mindenki hozzá tud tenni valamit egy közösség életéhez.',
        ],
      },
    ],
    motto: 'Két ország, két kultúra, számtalan közös lehetőség.',
    welcome: 'Szeretettel várunk mindenkit, aki szívesen kapcsolódna hozzánk, részt venne programjainkon, vagy velünk együtt építené ezt a közösséget.',
    missionTitle: 'Küldetésünk és értékeink',
    mission: [
      'A W3 célja, hogy közelebb hozza egymáshoz a Lengyelországban élő magyarokat és a magyar kultúra iránt érdeklődő lengyeleket. Olyan programokat és találkozási lehetőségeket szeretnénk teremteni, ahol a két kultúra megismerése mellett személyes kapcsolatok és új együttműködések is születhetnek.',
      'Fontos számunkra a magyar és lengyel hagyományok ápolása, a fiatalok megszólítása, a tudás és a tapasztalatok megosztása. Szívesen dolgozunk együtt civil szervezetekkel, iskolákkal, kulturális intézményekkel és más partnerekkel.',
      'Munkánk alapja a nyitottság, a kölcsönös tisztelet és a politikai függetlenség. Hiszünk abban, hogy egy közösség akkor működik jól, ha mindenki talál benne kapcsolódási lehetőséget.',
    ],
    teamTitle: 'Kik állnak mögöttünk?',
    team: [
      {
        name: 'Barbara Ábrahám-Szász', role: 'elnök · Prezes Zarządu',
        bio: 'A magyar–lengyel barátságot nem csupán történelmi örökségnek tekinti, hanem mindennapjai részének, amelyet szeretne továbbadni a következő generációknak. Családjával Varsóba költözve maga is megtapasztalta az új országban való életkezdés nehézségeit és egy támogató közösség hiányát. Személyes és szakmai tapasztalataira építve olyan befogadó magyar–lengyel közösség építésén dolgozik, amely segítséget, biztonságot és az összetartozás élményét nyújtja tagjainak.',
      },
      {
        name: 'Tekla Tóth', role: 'alelnök · Wiceprezes Zarządu',
        bio: 'A nemzetközi kapcsolatok, a partnerségépítés és az emberek, szervezetek összekapcsolása áll szakmai érdeklődésének középpontjában. A W3-ban intézményi, kulturális és üzleti együttműködések kialakításával, valamint nemzetközi kapcsolatok fejlesztésével foglalkozik. Különösen közel áll hozzá kulturális események, közösségi programok és nemzetközi kezdeményezések szervezése és koordinálása. Emellett aktívan dolgozik új együttműködések kialakításán lengyelországi és nemzetközi partnerekkel.',
      },
    ],
    portrait: 'Portréfotó',
    partnersTitle: 'Partnereink',
    partnersEmpty: 'Partnereink jóváhagyott logói hamarosan itt jelennek meg.',
    docsTitle: 'Dokumentumok és átláthatóság',
    docsIntro: 'Az egyesület működésével kapcsolatos nyilvános dokumentumokat itt tesszük közzé.',
    docs: ['Alapszabály (Statut)', 'KRS-adatok', 'Éves beszámolók'],
    officialData: 'Hivatalos adatok',
  },
  programs: {
    metaTitle: 'Programok – magyar közösségi és kulturális események Varsóban',
    metaDescription: 'A W3 közelgő eseményei, kulturális, oktatási, ifjúsági és Erasmus-projektjei, valamint korábbi programjaink archívuma.',
    eyebrow: 'Programok', title: 'Események és projektek',
    intro: 'Kulturális, közösségi, oktatási és ifjúsági programok a Lengyelországban élő magyaroknak, magyar–lengyel családoknak és a magyar kultúra iránt érdeklődő lengyeleknek.',
    filter: 'Szűrés téma szerint', allThemes: 'Mind',
    upcoming: 'Közelgő események', projects: 'Projektek', archive: 'Archívum – korábbi események',
    none: 'Ebben a témában jelenleg nincs meghirdetett program.',
    event: {
      when: 'Időpont', where: 'Helyszín', fee: 'Részvételi díj', deadline: 'Jelentkezési határidő', free: 'Ingyenes',
      register: 'Jelentkezés', registerLink: 'Jelentkezem', registerClosed: 'A jelentkezés lezárult.', past: 'Ez az esemény már lezajlott.',
      back: 'Vissza a programokhoz', theme: 'Téma',
    },
    project: { goal: 'Cél', period: 'Időszak', partners: 'Partnerek', results: 'Eredmények', type: 'Projekt' },
  },
  news: {
    metaTitle: 'Hírek – a W3 egyesület hírei és beszámolói',
    metaDescription: 'Programbeszámolók, partneri együttműködések, pályázati és projektfrissítések, interjúk – a W3 magyar–lengyel egyesület hírei.',
    eyebrow: 'Hírek', title: 'Mi történt nálunk?',
    intro: 'Programbeszámolók, partneri együttműködések, pályázati és projektfrissítések, interjúk.',
    back: 'Vissza a hírekhez',
    categories: { news: 'Hír', report: 'Beszámoló', partnership: 'Partnerség', project: 'Projekt', interview: 'Interjú' },
  },
  join: {
    metaTitle: 'Csatlakozz – tagság, önkéntesség, együttműködés',
    metaDescription: 'Csatlakozz a W3 magyar–lengyel közösséghez tagként, önkéntesként, partnerként vagy támogatóként.',
    eyebrow: 'Csatlakozz', title: 'Építsd velünk a közösséget',
    intro: 'Mindenkit szeretettel várunk, aki szívesen kapcsolódna hozzánk – egyéni érdeklődőként, önkéntesként vagy szervezetként. Írj nekünk, és megkeressük a közös lehetőségeket.',
    audiences: [
      { h: 'Magánszemélyeknek', p: 'Gyere el programjainkra, ismerkedj, és légy része egy befogadó magyar–lengyel közösségnek.' },
      { h: 'Önkénteseknek', p: 'Segíts események szervezésében, fordításban, kommunikációban vagy fotózásban – a saját idődhöz igazodva.' },
      { h: 'Intézményi partnereknek', p: 'Kulturális intézményekkel és szervezetekkel közös programokat, kiállításokat és projekteket valósítunk meg.' },
      { h: 'Iskoláknak', p: 'Oktatási és ifjúsági programok, nyelvi és kulturális foglalkozások, csereprogramok.' },
      { h: 'Civil szervezeteknek', p: 'Hosszú távú együttműködések, közös pályázatok és tapasztalatcsere.' },
      { h: 'Támogatóknak', p: 'Adományoddal vagy szakmai segítségeddel több magyar–lengyel találkozás jöhet létre.' },
    ],
    formTitle: 'Jelentkezés', formIntro: 'Töltsd ki az űrlapot, és hamarosan válaszolunk.',
  },
  contact: {
    metaTitle: 'Kapcsolat – Wiosenny Wiatr Wieje',
    metaDescription: 'Lépj kapcsolatba a W3 magyar–lengyel egyesülettel: kontakt@w3ngo.pl, Instagram, LinkedIn.',
    eyebrow: 'Kapcsolat', title: 'Írj nekünk!',
    intro: 'Kérdésed van, együttműködnél velünk, vagy csak szeretnél bekapcsolódni? Írj e-mailt, vagy használd az alábbi űrlapot.',
    email: 'E-mail', social: 'Kövess minket', formTitle: 'Üzenet küldése',
  },
  support: {
    metaTitle: 'Támogass minket – adomány a W3 egyesületnek',
    metaDescription: 'Támogasd a W3 magyar–lengyel egyesület kulturális, közösségi és oktatási programjait egyszeri banki átutalással vagy online.',
    eyebrow: 'Támogass minket', title: 'Segíts, hogy több magyar–lengyel találkozás jöhessen létre.',
    intro: 'Támogatásoddal kulturális, közösségi és oktatási programokat valósítunk meg, és új lehetőségeket teremtünk a magyar és lengyel közösségek együttműködésére.',
    usesTitle: 'Mire fordítjuk a támogatást?',
    uses: ['Kulturális és közösségi események szervezése', 'Oktatási és ifjúsági programok, nyelvi foglalkozások', 'Erasmus és nemzetközi csereprogramok', 'Önkénteseink munkájának támogatása'],
    bankTitle: 'Egyszeri banki átutalás',
    bankPending: 'A bankszámla adatait hamarosan közzétesszük.',
    holder: 'Számlatulajdonos', bank: 'Bank', account: 'Számlaszám', swift: 'SWIFT/BIC', reference: 'Közlemény', referenceValue: 'Darowizna na cele statutowe',
    onlineTitle: 'Egyszeri online támogatás',
    onlineText: 'Bankkártyával vagy online fizetéssel, néhány kattintással.',
    onlinePending: 'Az online támogatás hamarosan elérhető lesz.',
    onlineCta: 'Online támogatás',
    other: 'Más módon segítenél – szakmai tudással, helyszínnel, eszközökkel? Írj nekünk:',
  },
  privacy: {
    metaTitle: 'Adatvédelmi tájékoztató',
    metaDescription: 'A Wiosenny Wiatr Wieje egyesület adatvédelmi tájékoztatója (GDPR/RODO).',
    title: 'Adatvédelmi tájékoztató', updated: 'Hatályos', updatedDate: '2026. december 2.',
  },
  form: {
    name: 'Név', email: 'E-mail-cím', phone: 'Telefonszám', org: 'Szervezet', message: 'Üzenet', optional: 'nem kötelező',
    subject: 'Tárgy', topics: { general: 'Általános kérdés', cooperation: 'Együttműködés', media: 'Sajtó, média', other: 'Egyéb' },
    role: 'Így kapcsolódnék', roles: { member: 'Tagként', volunteer: 'Önkéntesként', partner: 'Partnerként (intézmény, iskola, civil szervezet)', supporter: 'Támogatóként' },
    participants: 'Résztvevők száma', eventLabel: 'Esemény',
    consent: 'Elolvastam az adatvédelmi tájékoztatót, és hozzájárulok, hogy a W3 a megadott adataimat a megkeresésem megválaszolása céljából kezelje.',
    privacyLink: 'Adatvédelmi tájékoztató',
    submit: 'Küldés', submitRegister: 'Jelentkezés elküldése', sending: 'Küldés…',
    doneTitle: 'Köszönjük!', done: 'Megkaptuk az üzeneted, hamarosan válaszolunk. A megadott címre visszaigazoló e-mailt küldtünk.',
    errors: {
      name: 'Kérjük, add meg a neved.', email: 'Kérjük, érvényes e-mail-címet adj meg.', message: 'Kérjük, írj néhány szót.',
      consent: 'A küldéshez el kell fogadnod az adatvédelmi tájékoztatót.', role: 'Kérjük, válassz legalább egy lehetőséget.',
      generic: 'Az üzenetet most nem sikerült elküldeni. Kérjük, írj közvetlenül ide:', rate: 'Túl sok próbálkozás. Kérjük, próbáld újra néhány perc múlva.',
      summary: 'Kérjük, javítsd a jelölt mezőket.',
    },
  },
  search: {
    title: 'Keresés az oldalon', placeholder: 'Események, projektek, hírek…', close: 'Bezárás',
    hint: 'Írj be legalább 2 karaktert.', none: 'Nincs találat.', results: 'találat',
    types: { page: 'Oldal', event: 'Esemény', project: 'Projekt', news: 'Hír' },
  },
  footer: {
    org: 'Egyesület', info: 'Információ', contact: 'Kapcsolat', rights: 'Minden jog fenntartva.',
    cookies: 'Az oldal nem használ sütiket; a látogatottságot sütik nélkül, anonim módon mérjük.',
    team: 'Csapatunk', partners: 'Partnereink', docs: 'Dokumentumok',
  },
  onepager: {
    nav: { activities: 'Tevékenységünk', about: 'Rólunk', join: 'Csatlakozz' },
    activitiesEyebrow: 'Tevékenységünk', activitiesTitle: 'Öt terület, egy közösség',
    activities: {
      community: 'Találkozókat és közös programokat szervezünk, és építjük a magyar és lengyel közösségek személyes kapcsolatait.',
      culture: 'Ápoljuk a magyar és lengyel hagyományokat – koncertekkel, néptánccal, ünnepekkel és kiállításokkal.',
      volunteering: 'Programjainkat önkénteseinkkel közösen valósítjuk meg – mindenki hozzá tud tenni valamit.',
      future: 'Megszólítjuk a fiatalokat: oktatási, nyelvi és ifjúsági programok a következő generációnak.',
      erasmus: 'Nemzetközi csereprogramok és együttműködések magyar, lengyel és európai partnerekkel.',
    } as Record<Theme, string>,
    joinEyebrow: 'Csatlakozz', joinTitle: 'Építsd velünk a közösséget',
    credits: 'Fotók',
  },
  notFound: { title: 'Az oldal nem található', text: 'Lehet, hogy az oldal elköltözött vagy megszűnt.', home: 'Vissza a főoldalra' },
}

export type Dict = typeof hu

const pl: Dict = {
  langName: 'Polski',
  meta: {
    title: 'Wiosenny Wiatr Wieje (W3) – polsko-węgierskie stowarzyszenie w Warszawie',
    description:
      'W3 to polsko-węgierskie stowarzyszenie non-profit działające w Polsce: wydarzenia kulturalne, społeczne, edukacyjne i młodzieżowe dla Węgrów w Polsce i Polaków zainteresowanych kulturą węgierską.',
  },
  skip: 'Przejdź do treści',
  nav: { about: 'O nas', programs: 'Program', news: 'Aktualności', join: 'Dołącz', contact: 'Kontakt', support: 'Wesprzyj nas', privacy: 'Prywatność' },
  header: {
    main: 'Nawigacja główna', home: 'Wiosenny Wiatr Wieje – strona główna', menuOpen: 'Otwórz menu', menuClose: 'Zamknij menu',
    search: 'Szukaj', language: 'Język',
  },
  staging: 'Wersja testowa – daty, zdjęcia i część treści to dane przykładowe.',
  sample: 'Przykład',
  common: {
    more: 'Więcej', all: 'Wszystkie', back: 'Wstecz', readMore: 'Czytaj', details: 'Szczegóły', photo: 'Miejsce na zdjęcie',
    tbc: 'wkrótce', breadcrumb: 'Ścieżka nawigacji',
  },
  themes: { community: 'Wspólnota', culture: 'Kultura', volunteering: 'Wolontariat', future: 'Przyszłość', erasmus: 'Erasmus' },
  home: {
    eyebrow: 'Polsko-węgierskie stowarzyszenie non-profit',
    title: 'Łączymy społeczności węgierskie i polskie.',
    lead: 'Poprzez inicjatywy kulturalne, edukacyjne i społeczne wzmacniamy wielowiekową przyjaźń naszych narodów – w Polsce, na co dzień.',
    sub: 'Wierzymy, że wspólne wartości, kultura i relacje międzyludzkie wzmacniają nasze społeczności.',
    ctaAbout: 'Poznaj nas', ctaPrograms: 'Nasz program',
    heroPhoto: 'Zdjęcie otwierające: prawdziwe zdjęcie z wydarzenia W3',
    quote: '„Polak, Węgier – dwa bratanki”', quoteSub: 'Lengyel, magyar – két jó barát.',
    valuesLabel: 'Nasze wartości',
    upcomingEyebrow: 'Nadchodzące wydarzenia', upcomingTitle: 'Wydarzenia, które nas łączą', allPrograms: 'Cały program',
    noUpcoming: 'Wkrótce ogłosimy nowe wydarzenia. Obserwuj nas w mediach społecznościowych!',
    aboutEyebrow: 'O nas', aboutTitle: 'Budujemy most między dwoma narodami',
    aboutText: [
      'WIOSENNY WIATR WIEJE (W3) to polsko-węgierskie stowarzyszenie non-profit działające w Polsce, którego celem jest zbliżanie do siebie ludzi, społeczności i kultur obu krajów.',
      'Dla nas relacje polsko-węgierskie to nie tylko wspólna historia i tradycje, ale także żywe, codzienne więzi.',
    ],
    aboutPhoto: 'Zdjęcie grupowe: zespół i wolontariusze W3',
    aboutCta: 'Poznaj nas', docsCta: 'Dokumenty i przejrzystość',
    partnersTitle: 'Partnerzy i sponsorzy', partnerSlot: 'Logo partnera',
    newsEyebrow: 'Aktualności', newsTitle: 'Co u nas słychać?', allNews: 'Wszystkie aktualności',
  },
  supportBand: {
    title: 'Pomóż, aby mogło dojść do większej liczby polsko-węgierskich spotkań.',
    text: 'Dzięki Twojemu wsparciu realizujemy programy kulturalne, społeczne i edukacyjne oraz tworzymy nowe możliwości współpracy społeczności węgierskiej i polskiej.',
    cta: 'Wesprzyj nas', join: 'Dołącz',
  },
  about: {
    metaTitle: 'O nas – polsko-węgierskie stowarzyszenie w Warszawie',
    metaDescription: 'Poznaj stowarzyszenie WIOSENNY WIATR WIEJE (W3): naszą historię, misję, wartości i zespół, który buduje polsko-węgierską wspólnotę w Polsce.',
    eyebrow: 'O nas', title: 'WIOSENNY WIATR WIEJE', tagline: 'Wspólnota, która łączy.',
    intro: [
      'WIOSENNY WIATR WIEJE (W3) to polsko-węgierskie stowarzyszenie non-profit działające w Polsce, którego celem jest zbliżanie do siebie ludzi, społeczności i kultur obu krajów.',
      'Nasza historia zaczęła się z inicjatywy kilkorga Węgrów mieszkających w Polsce. Organizowaliśmy spotkania, wydarzenia kulturalne i wspólne inicjatywy, a dołączało do nas coraz więcej osób. Dzięki wspólnie spędzonemu czasowi, wspólnym doświadczeniom i otwartości na siebie nawzajem stopniowo staliśmy się wspólnotą – i chcieliśmy nadać jej formalne ramy. Tak w 2026 roku w Warszawie powstało W3.',
    ],
    blocks: [
      {
        h: 'Co reprezentujemy?',
        p: [
          'Dla nas relacje polsko-węgierskie to nie tylko wspólna historia i tradycje, ale także żywe, codzienne więzi. Chcemy tworzyć okazje do spotkań, wymiany doświadczeń, wspólnej nauki i współpracy.',
          'Poprzez wydarzenia kulturalne i społeczne, programy edukacyjne i młodzieżowe oraz współpracę z organizacjami pozarządowymi i instytucjami dbamy o to, by te więzi stawały się coraz silniejsze.',
        ],
      },
      {
        h: 'Jaką wspólnotę budujemy?',
        p: [
          'Otwartą i przyjazną – taką, w której Węgrzy mieszkający w Polsce, rodziny polsko-węgierskie i Polacy zainteresowani kulturą węgierską mogą poczuć się jak u siebie.',
          'Wierzymy, że ze wspólnych doświadczeń rodzą się prawdziwe relacje i że każdy może wnieść coś do życia wspólnoty.',
        ],
      },
    ],
    motto: 'Dwa kraje, dwie kultury, niezliczone wspólne możliwości.',
    welcome: 'Serdecznie zapraszamy wszystkich, którzy chcieliby się z nami związać, wziąć udział w naszych wydarzeniach lub razem z nami budować tę wspólnotę.',
    missionTitle: 'Nasza misja i wartości',
    mission: [
      'Celem W3 jest zbliżanie do siebie Węgrów mieszkających w Polsce i Polaków zainteresowanych kulturą węgierską. Chcemy tworzyć programy i okazje do spotkań, podczas których – obok poznawania obu kultur – rodzą się osobiste relacje i nowe formy współpracy.',
      'Ważne są dla nas pielęgnowanie tradycji węgierskich i polskich, docieranie do młodych ludzi oraz dzielenie się wiedzą i doświadczeniem. Chętnie współpracujemy z organizacjami pozarządowymi, szkołami, instytucjami kultury i innymi partnerami.',
      'Podstawą naszej pracy są otwartość, wzajemny szacunek i niezależność polityczna. Wierzymy, że wspólnota działa dobrze wtedy, gdy każdy znajduje w niej swoje miejsce.',
    ],
    teamTitle: 'Kto za nami stoi?',
    team: [
      {
        name: 'Barbara Ábrahám-Szász', role: 'Prezes Zarządu · elnök',
        bio: 'Przyjaźń polsko-węgierską traktuje nie tylko jako dziedzictwo historyczne, ale jako część codzienności, którą chce przekazać kolejnym pokoleniom. Po przeprowadzce z rodziną do Warszawy sama doświadczyła trudności związanych z rozpoczynaniem życia w nowym kraju i braku wspierającej wspólnoty. Opierając się na osobistych i zawodowych doświadczeniach, buduje otwartą polsko-węgierską wspólnotę, która daje swoim członkom wsparcie, poczucie bezpieczeństwa i przynależności.',
      },
      {
        name: 'Tekla Tóth', role: 'Wiceprezes Zarządu · alelnök',
        bio: 'W centrum jej zainteresowań zawodowych są stosunki międzynarodowe, budowanie partnerstw oraz łączenie ludzi i organizacji. W W3 zajmuje się nawiązywaniem współpracy instytucjonalnej, kulturalnej i biznesowej oraz rozwijaniem kontaktów międzynarodowych. Szczególnie bliskie jest jej organizowanie i koordynowanie wydarzeń kulturalnych, programów społecznych i inicjatyw międzynarodowych. Aktywnie pracuje także nad nowymi formami współpracy z partnerami w Polsce i za granicą.',
      },
    ],
    portrait: 'Zdjęcie portretowe',
    partnersTitle: 'Nasi partnerzy',
    partnersEmpty: 'Zatwierdzone logotypy naszych partnerów pojawią się tu wkrótce.',
    docsTitle: 'Dokumenty i przejrzystość',
    docsIntro: 'W tym miejscu publikujemy dokumenty dotyczące działalności stowarzyszenia.',
    docs: ['Statut', 'Dane z KRS', 'Sprawozdania roczne'],
    officialData: 'Dane rejestrowe',
  },
  programs: {
    metaTitle: 'Program – węgierskie wydarzenia kulturalne i społeczne w Warszawie',
    metaDescription: 'Nadchodzące wydarzenia W3, projekty kulturalne, edukacyjne, młodzieżowe i Erasmus oraz archiwum wcześniejszych wydarzeń.',
    eyebrow: 'Program', title: 'Wydarzenia i projekty',
    intro: 'Wydarzenia kulturalne, społeczne, edukacyjne i młodzieżowe dla Węgrów w Polsce, rodzin polsko-węgierskich i Polaków zainteresowanych kulturą węgierską.',
    filter: 'Filtruj według tematu', allThemes: 'Wszystkie',
    upcoming: 'Nadchodzące wydarzenia', projects: 'Projekty', archive: 'Archiwum – wcześniejsze wydarzenia',
    none: 'W tym temacie nie ma obecnie zaplanowanych wydarzeń.',
    event: {
      when: 'Termin', where: 'Miejsce', fee: 'Opłata', deadline: 'Termin zgłoszeń', free: 'Bezpłatnie',
      register: 'Zgłoszenie', registerLink: 'Zgłaszam się', registerClosed: 'Zapisy zostały zamknięte.', past: 'To wydarzenie już się odbyło.',
      back: 'Powrót do programu', theme: 'Temat',
    },
    project: { goal: 'Cel', period: 'Okres', partners: 'Partnerzy', results: 'Rezultaty', type: 'Projekt' },
  },
  news: {
    metaTitle: 'Aktualności – wiadomości i relacje stowarzyszenia W3',
    metaDescription: 'Relacje z wydarzeń, partnerstwa, informacje o projektach i grantach, wywiady – aktualności polsko-węgierskiego stowarzyszenia W3.',
    eyebrow: 'Aktualności', title: 'Co u nas słychać?',
    intro: 'Relacje z wydarzeń, współpraca z partnerami, informacje o projektach i grantach, wywiady.',
    back: 'Powrót do aktualności',
    categories: { news: 'Aktualność', report: 'Relacja', partnership: 'Partnerstwo', project: 'Projekt', interview: 'Wywiad' },
  },
  join: {
    metaTitle: 'Dołącz – członkostwo, wolontariat, współpraca',
    metaDescription: 'Dołącz do polsko-węgierskiej wspólnoty W3 jako członek, wolontariusz, partner lub darczyńca.',
    eyebrow: 'Dołącz', title: 'Twórz z nami wspólnotę',
    intro: 'Serdecznie zapraszamy każdego, kto chciałby się z nami związać – indywidualnie, jako wolontariusz lub jako organizacja. Napisz do nas, a znajdziemy wspólne możliwości.',
    audiences: [
      { h: 'Dla osób prywatnych', p: 'Przyjdź na nasze wydarzenia, poznaj nowych ludzi i stań się częścią otwartej polsko-węgierskiej wspólnoty.' },
      { h: 'Dla wolontariuszy', p: 'Pomóż w organizacji wydarzeń, tłumaczeniach, komunikacji lub fotografii – w dogodnym dla siebie czasie.' },
      { h: 'Dla instytucji', p: 'Z instytucjami kultury i organizacjami realizujemy wspólne wydarzenia, wystawy i projekty.' },
      { h: 'Dla szkół', p: 'Programy edukacyjne i młodzieżowe, zajęcia językowe i kulturalne, wymiany.' },
      { h: 'Dla organizacji pozarządowych', p: 'Długofalowa współpraca, wspólne wnioski grantowe i wymiana doświadczeń.' },
      { h: 'Dla darczyńców', p: 'Dzięki Twojej darowiźnie lub wsparciu eksperckiemu może dojść do większej liczby polsko-węgierskich spotkań.' },
    ],
    formTitle: 'Zgłoszenie', formIntro: 'Wypełnij formularz – wkrótce odpowiemy.',
  },
  contact: {
    metaTitle: 'Kontakt – Wiosenny Wiatr Wieje',
    metaDescription: 'Skontaktuj się z polsko-węgierskim stowarzyszeniem W3: kontakt@w3ngo.pl, Instagram, LinkedIn.',
    eyebrow: 'Kontakt', title: 'Napisz do nas!',
    intro: 'Masz pytanie, chcesz z nami współpracować albo po prostu dołączyć? Napisz e-mail lub skorzystaj z formularza poniżej.',
    email: 'E-mail', social: 'Obserwuj nas', formTitle: 'Wyślij wiadomość',
  },
  support: {
    metaTitle: 'Wesprzyj nas – darowizna dla stowarzyszenia W3',
    metaDescription: 'Wesprzyj programy kulturalne, społeczne i edukacyjne polsko-węgierskiego stowarzyszenia W3 jednorazowym przelewem lub płatnością online.',
    eyebrow: 'Wesprzyj nas', title: 'Pomóż, aby mogło dojść do większej liczby polsko-węgierskich spotkań.',
    intro: 'Dzięki Twojemu wsparciu realizujemy programy kulturalne, społeczne i edukacyjne oraz tworzymy nowe możliwości współpracy społeczności węgierskiej i polskiej.',
    usesTitle: 'Na co przeznaczamy wsparcie?',
    uses: ['Organizację wydarzeń kulturalnych i społecznych', 'Programy edukacyjne i młodzieżowe, zajęcia językowe', 'Wymiany Erasmus i projekty międzynarodowe', 'Wsparcie pracy naszych wolontariuszy'],
    bankTitle: 'Jednorazowy przelew bankowy',
    bankPending: 'Dane rachunku bankowego opublikujemy wkrótce.',
    holder: 'Odbiorca', bank: 'Bank', account: 'Numer rachunku', swift: 'SWIFT/BIC', reference: 'Tytuł przelewu', referenceValue: 'Darowizna na cele statutowe',
    onlineTitle: 'Jednorazowa wpłata online',
    onlineText: 'Kartą płatniczą lub szybką płatnością online – w kilku kliknięciach.',
    onlinePending: 'Wpłaty online będą dostępne wkrótce.',
    onlineCta: 'Wpłać online',
    other: 'Chcesz pomóc inaczej – wiedzą, miejscem, sprzętem? Napisz do nas:',
  },
  privacy: {
    metaTitle: 'Polityka prywatności',
    metaDescription: 'Polityka prywatności stowarzyszenia Wiosenny Wiatr Wieje (RODO).',
    title: 'Polityka prywatności', updated: 'Obowiązuje od', updatedDate: '2 grudnia 2026 r.',
  },
  form: {
    name: 'Imię i nazwisko', email: 'Adres e-mail', phone: 'Telefon', org: 'Organizacja', message: 'Wiadomość', optional: 'opcjonalnie',
    subject: 'Temat', topics: { general: 'Pytanie ogólne', cooperation: 'Współpraca', media: 'Media', other: 'Inne' },
    role: 'Chcę dołączyć jako', roles: { member: 'Członek', volunteer: 'Wolontariusz', partner: 'Partner (instytucja, szkoła, organizacja)', supporter: 'Darczyńca' },
    participants: 'Liczba uczestników', eventLabel: 'Wydarzenie',
    consent: 'Zapoznałem(-am) się z polityką prywatności i wyrażam zgodę na przetwarzanie przez W3 podanych danych w celu udzielenia odpowiedzi na moje zgłoszenie.',
    privacyLink: 'Polityka prywatności',
    submit: 'Wyślij', submitRegister: 'Wyślij zgłoszenie', sending: 'Wysyłanie…',
    doneTitle: 'Dziękujemy!', done: 'Otrzymaliśmy Twoją wiadomość i wkrótce odpowiemy. Na podany adres wysłaliśmy potwierdzenie.',
    errors: {
      name: 'Podaj imię i nazwisko.', email: 'Podaj prawidłowy adres e-mail.', message: 'Napisz kilka słów.',
      consent: 'Aby wysłać formularz, zaakceptuj politykę prywatności.', role: 'Wybierz co najmniej jedną opcję.',
      generic: 'Nie udało się teraz wysłać wiadomości. Napisz bezpośrednio na adres:', rate: 'Zbyt wiele prób. Spróbuj ponownie za kilka minut.',
      summary: 'Popraw zaznaczone pola.',
    },
  },
  search: {
    title: 'Szukaj w serwisie', placeholder: 'Wydarzenia, projekty, aktualności…', close: 'Zamknij',
    hint: 'Wpisz co najmniej 2 znaki.', none: 'Brak wyników.', results: 'wyników',
    types: { page: 'Strona', event: 'Wydarzenie', project: 'Projekt', news: 'Aktualność' },
  },
  footer: {
    org: 'Stowarzyszenie', info: 'Informacje', contact: 'Kontakt', rights: 'Wszelkie prawa zastrzeżone.',
    cookies: 'Serwis nie używa plików cookie; statystyki odwiedzin zbieramy anonimowo, bez cookies.',
    team: 'Zespół', partners: 'Partnerzy', docs: 'Dokumenty',
  },
  onepager: {
    nav: { activities: 'Czym się zajmujemy', about: 'O nas', join: 'Dołącz' },
    activitiesEyebrow: 'Czym się zajmujemy', activitiesTitle: 'Pięć obszarów, jedna wspólnota',
    activities: {
      community: 'Organizujemy spotkania i wspólne wydarzenia oraz budujemy osobiste więzi między społecznościami węgierską i polską.',
      culture: 'Pielęgnujemy tradycje węgierskie i polskie – koncertami, tańcem ludowym, świętami i wystawami.',
      volunteering: 'Nasze działania realizujemy razem z wolontariuszami – każdy może wnieść coś od siebie.',
      future: 'Docieramy do młodych ludzi: programy edukacyjne, językowe i młodzieżowe dla kolejnego pokolenia.',
      erasmus: 'Międzynarodowe wymiany i współpraca z partnerami z Węgier, Polski i całej Europy.',
    },
    joinEyebrow: 'Dołącz', joinTitle: 'Twórz z nami wspólnotę',
    credits: 'Zdjęcia',
  },
  notFound: { title: 'Nie znaleziono strony', text: 'Strona mogła zostać przeniesiona lub usunięta.', home: 'Wróć na stronę główną' },
}

const en: Dict = {
  langName: 'English',
  meta: {
    title: 'Wiosenny Wiatr Wieje (W3) – Hungarian–Polish association in Warsaw',
    description:
      'W3 is a Hungarian–Polish non-profit association in Poland: cultural, community, educational and youth programmes for the Hungarian community in Poland and Poles interested in Hungarian culture.',
  },
  skip: 'Skip to content',
  nav: { about: 'About', programs: 'Programmes', news: 'News', join: 'Join us', contact: 'Contact', support: 'Support us', privacy: 'Privacy' },
  header: {
    main: 'Main navigation', home: 'Wiosenny Wiatr Wieje – home', menuOpen: 'Open menu', menuClose: 'Close menu',
    search: 'Search', language: 'Language',
  },
  staging: 'Staging version – dates, photos and some content are sample data.',
  sample: 'Sample',
  common: {
    more: 'More', all: 'All', back: 'Back', readMore: 'Read', details: 'Details', photo: 'Photo placeholder',
    tbc: 'coming soon', breadcrumb: 'Breadcrumb',
  },
  themes: { community: 'Community', culture: 'Culture', volunteering: 'Volunteering', future: 'Future', erasmus: 'Erasmus' },
  home: {
    eyebrow: 'Hungarian–Polish non-profit association',
    title: 'Connecting Hungarian and Polish communities.',
    lead: 'Through cultural, educational and community initiatives we strengthen the centuries-old friendship of our two nations – in Poland, every day.',
    sub: 'We believe that shared values, culture and human connection make our communities stronger.',
    ctaAbout: 'Get to know us', ctaPrograms: 'Our programmes',
    heroPhoto: 'Opening photo: a real photo from a W3 event',
    quote: '“Polak, Węgier – dwa bratanki”', quoteSub: 'Pole and Hungarian – two good friends.',
    valuesLabel: 'Our values',
    upcomingEyebrow: 'Upcoming programmes', upcomingTitle: 'Events that bring us together', allPrograms: 'All programmes',
    noUpcoming: 'New events will be announced soon. Follow us on social media!',
    aboutEyebrow: 'About us', aboutTitle: 'Building a bridge between two nations',
    aboutText: [
      'WIOSENNY WIATR WIEJE (W3) is a Hungarian–Polish non-profit association based in Poland that brings together the people, communities and cultures of both countries.',
      'For us, the Hungarian–Polish relationship is not only shared history and traditions, but living, everyday connections.',
    ],
    aboutPhoto: 'Group photo: the W3 team and volunteers',
    aboutCta: 'Get to know us', docsCta: 'Documents and transparency',
    partnersTitle: 'Partners and supporters', partnerSlot: 'Partner logo',
    newsEyebrow: 'News', newsTitle: 'What’s new with us?', allNews: 'All news',
  },
  supportBand: {
    title: 'Help us create more Hungarian–Polish encounters.',
    text: 'Your support helps us run cultural, community and educational programmes and open up new opportunities for Hungarian and Polish communities to work together.',
    cta: 'Support us', join: 'Join us',
  },
  about: {
    metaTitle: 'About us – Hungarian–Polish association in Warsaw',
    metaDescription: 'Meet WIOSENNY WIATR WIEJE (W3): our story, mission, values and the team building the Hungarian community in Poland.',
    eyebrow: 'About us', title: 'WIOSENNY WIATR WIEJE', tagline: 'A community that connects.',
    intro: [
      'WIOSENNY WIATR WIEJE (W3) is a Hungarian–Polish non-profit association based in Poland that brings together the people, communities and cultures of both countries.',
      'Our story began with a few Hungarians living in Poland. We organised meet-ups, cultural events and joint activities, and more and more people joined us. Through time spent together, shared experiences and openness to one another, we gradually grew into a community – and we wanted to give it a formal framework. That is how W3 was founded in Warsaw in 2026.',
    ],
    blocks: [
      {
        h: 'What do we stand for?',
        p: [
          'For us, the Hungarian–Polish relationship is not only shared history and traditions, but living, everyday connections. We want to create opportunities to meet, exchange experiences, learn together and cooperate.',
          'Through cultural and community events, educational and youth programmes, and partnerships with civil society and institutions, we work to make these ties ever stronger.',
        ],
      },
      {
        h: 'What kind of community are we building?',
        p: [
          'An open and welcoming one, where Hungarians living in Poland, Hungarian–Polish families and Poles interested in Hungarian culture can all feel at home.',
          'We believe that real relationships grow out of shared experiences, and that everyone can contribute something to the life of a community.',
        ],
      },
    ],
    motto: 'Two countries, two cultures, countless shared opportunities.',
    welcome: 'Everyone who would like to connect with us, take part in our programmes or build this community with us is warmly welcome.',
    missionTitle: 'Our mission and values',
    mission: [
      'W3 aims to bring Hungarians living in Poland and Poles interested in Hungarian culture closer together. We create programmes and opportunities to meet where, alongside getting to know both cultures, personal connections and new partnerships can grow.',
      'We care about keeping Hungarian and Polish traditions alive, reaching out to young people, and sharing knowledge and experience. We are glad to work with NGOs, schools, cultural institutions and other partners.',
      'Our work is grounded in openness, mutual respect and political independence. We believe a community works well when everyone can find their own way to belong.',
    ],
    teamTitle: 'Who we are',
    team: [
      {
        name: 'Barbara Ábrahám-Szász', role: 'President · Prezes Zarządu',
        bio: 'She sees Hungarian–Polish friendship not just as a historical legacy but as part of everyday life – something she wants to pass on to the next generations. Having moved to Warsaw with her family, she experienced first-hand how hard it is to start a life in a new country without a supportive community. Drawing on her personal and professional experience, she is building an inclusive Hungarian–Polish community that gives its members help, security and a sense of belonging.',
      },
      {
        name: 'Tekla Tóth', role: 'Vice-President · Wiceprezes Zarządu',
        bio: 'Her professional interests centre on international relations, building partnerships and connecting people and organisations. At W3 she develops institutional, cultural and business partnerships and international relations. She is especially passionate about organising and coordinating cultural events, community programmes and international initiatives, and actively works on new partnerships in Poland and abroad.',
      },
    ],
    portrait: 'Portrait photo',
    partnersTitle: 'Our partners',
    partnersEmpty: 'Approved logos of our partners will appear here soon.',
    docsTitle: 'Documents and transparency',
    docsIntro: 'Public documents about the association’s work are published here.',
    docs: ['Statute (Statut)', 'National Court Register (KRS) data', 'Annual reports'],
    officialData: 'Registration details',
  },
  programs: {
    metaTitle: 'Programmes – Hungarian community and cultural events in Warsaw',
    metaDescription: 'Upcoming W3 events, cultural, educational, youth and Erasmus projects, and an archive of past programmes.',
    eyebrow: 'Programmes', title: 'Events and projects',
    intro: 'Cultural, community, educational and youth programmes for Hungarians in Poland, Hungarian–Polish families and Poles interested in Hungarian culture.',
    filter: 'Filter by theme', allThemes: 'All',
    upcoming: 'Upcoming events', projects: 'Projects', archive: 'Archive – past events',
    none: 'There are no programmes in this theme at the moment.',
    event: {
      when: 'Date', where: 'Venue', fee: 'Fee', deadline: 'Registration deadline', free: 'Free',
      register: 'Registration', registerLink: 'Register', registerClosed: 'Registration is closed.', past: 'This event has already taken place.',
      back: 'Back to programmes', theme: 'Theme',
    },
    project: { goal: 'Goal', period: 'Period', partners: 'Partners', results: 'Results', type: 'Project' },
  },
  news: {
    metaTitle: 'News – updates and reports from W3',
    metaDescription: 'Event reports, partnerships, project and grant updates and interviews from the Hungarian–Polish association W3.',
    eyebrow: 'News', title: 'What’s new with us?',
    intro: 'Event reports, partnerships, project and grant updates, interviews.',
    back: 'Back to news',
    categories: { news: 'News', report: 'Report', partnership: 'Partnership', project: 'Project', interview: 'Interview' },
  },
  join: {
    metaTitle: 'Join us – membership, volunteering, partnership',
    metaDescription: 'Join the Hungarian–Polish W3 community as a member, volunteer, partner or supporter.',
    eyebrow: 'Join us', title: 'Build the community with us',
    intro: 'Everyone who would like to connect with us is welcome – as an individual, a volunteer or an organisation. Write to us and we’ll find what we can do together.',
    audiences: [
      { h: 'Individuals', p: 'Come to our events, meet people and become part of a welcoming Hungarian–Polish community.' },
      { h: 'Volunteers', p: 'Help with organising events, translation, communication or photography – whenever suits you.' },
      { h: 'Institutions', p: 'We run joint events, exhibitions and projects with cultural institutions and organisations.' },
      { h: 'Schools', p: 'Educational and youth programmes, language and culture workshops, exchanges.' },
      { h: 'NGOs', p: 'Long-term cooperation, joint grant applications and sharing experience.' },
      { h: 'Supporters', p: 'Your donation or expertise makes more Hungarian–Polish encounters possible.' },
    ],
    formTitle: 'Get involved', formIntro: 'Fill in the form and we’ll get back to you soon.',
  },
  contact: {
    metaTitle: 'Contact – Wiosenny Wiatr Wieje',
    metaDescription: 'Get in touch with the Hungarian–Polish association W3: kontakt@w3ngo.pl, Instagram, LinkedIn.',
    eyebrow: 'Contact', title: 'Write to us!',
    intro: 'Have a question, want to work with us, or simply want to get involved? Send us an email or use the form below.',
    email: 'Email', social: 'Follow us', formTitle: 'Send a message',
  },
  support: {
    metaTitle: 'Support us – donate to W3',
    metaDescription: 'Support the cultural, community and educational programmes of the Hungarian–Polish association W3 with a one-off bank transfer or online payment.',
    eyebrow: 'Support us', title: 'Help us create more Hungarian–Polish encounters.',
    intro: 'Your support helps us run cultural, community and educational programmes and open up new opportunities for Hungarian and Polish communities to work together.',
    usesTitle: 'What your support funds',
    uses: ['Cultural and community events', 'Educational and youth programmes, language workshops', 'Erasmus and international exchanges', 'Supporting the work of our volunteers'],
    bankTitle: 'One-off bank transfer',
    bankPending: 'Bank account details will be published soon.',
    holder: 'Account holder', bank: 'Bank', account: 'Account number', swift: 'SWIFT/BIC', reference: 'Payment reference', referenceValue: 'Darowizna na cele statutowe',
    onlineTitle: 'One-off online donation',
    onlineText: 'By card or online payment, in a few clicks.',
    onlinePending: 'Online donations will be available soon.',
    onlineCta: 'Donate online',
    other: 'Would you like to help in another way – with expertise, a venue or equipment? Write to us:',
  },
  privacy: {
    metaTitle: 'Privacy policy',
    metaDescription: 'Privacy policy of the Wiosenny Wiatr Wieje association (GDPR).',
    title: 'Privacy policy', updated: 'Effective from', updatedDate: '2 December 2026',
  },
  form: {
    name: 'Name', email: 'Email address', phone: 'Phone', org: 'Organisation', message: 'Message', optional: 'optional',
    subject: 'Subject', topics: { general: 'General question', cooperation: 'Partnership', media: 'Press and media', other: 'Other' },
    role: 'I’d like to join as', roles: { member: 'Member', volunteer: 'Volunteer', partner: 'Partner (institution, school, NGO)', supporter: 'Supporter' },
    participants: 'Number of participants', eventLabel: 'Event',
    consent: 'I have read the privacy policy and agree that W3 may process the data I provide in order to answer my enquiry.',
    privacyLink: 'Privacy policy',
    submit: 'Send', submitRegister: 'Send registration', sending: 'Sending…',
    doneTitle: 'Thank you!', done: 'We have received your message and will reply soon. A confirmation has been sent to your email address.',
    errors: {
      name: 'Please enter your name.', email: 'Please enter a valid email address.', message: 'Please write a few words.',
      consent: 'Please accept the privacy policy to send the form.', role: 'Please choose at least one option.',
      generic: 'We couldn’t send your message just now. Please write to us directly at:', rate: 'Too many attempts. Please try again in a few minutes.',
      summary: 'Please correct the highlighted fields.',
    },
  },
  search: {
    title: 'Search the site', placeholder: 'Events, projects, news…', close: 'Close',
    hint: 'Type at least 2 characters.', none: 'No results.', results: 'results',
    types: { page: 'Page', event: 'Event', project: 'Project', news: 'News' },
  },
  footer: {
    org: 'Association', info: 'Information', contact: 'Contact', rights: 'All rights reserved.',
    cookies: 'This site uses no cookies; visits are measured anonymously without cookies.',
    team: 'Team', partners: 'Partners', docs: 'Documents',
  },
  onepager: {
    nav: { activities: 'What we do', about: 'About us', join: 'Join us' },
    activitiesEyebrow: 'What we do', activitiesTitle: 'Five areas, one community',
    activities: {
      community: 'We organise meet-ups and shared events, and build personal ties between the Hungarian and Polish communities.',
      culture: 'We keep Hungarian and Polish traditions alive – with concerts, folk dance, celebrations and exhibitions.',
      volunteering: 'Our programmes are run together with our volunteers – everyone can contribute something.',
      future: 'We reach out to young people: educational, language and youth programmes for the next generation.',
      erasmus: 'International exchanges and partnerships with Hungarian, Polish and European partners.',
    },
    joinEyebrow: 'Join us', joinTitle: 'Build the community with us',
    credits: 'Photos',
  },
  notFound: { title: 'Page not found', text: 'The page may have moved or no longer exists.', home: 'Back to the home page' },
}

const DICTS: Record<Locale, Dict> = { hu, pl, en }
export const getDict = (lang: Locale) => DICTS[lang]
