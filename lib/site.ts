// Site-wide constants. Values marked TODO are still to be provided by the association (see the brief, section 9).

export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://w3ngo.pl').replace(/\/$/, '')

/** Staging: noindex everywhere, a thin banner, and visible placeholders for content that is not yet supplied.
 *  Set NEXT_PUBLIC_STAGING=false on the production deployment. */
export const STAGING = process.env.NEXT_PUBLIC_STAGING !== 'false'

export const CONTACT_EMAIL = 'kontakt@w3ngo.pl'

export const ORG = {
  name: 'Wiosenny Wiatr Wieje',
  short: 'W3',
  legalName: 'Stowarzyszenie „Wiosenny Wiatr Wieje”',
  city: 'Warszawa',
  founded: 2026,
  // TODO: KRS, NIP, REGON, registered address — publish only once verified by the association.
  krs: '',
  nip: '',
  regon: '',
  address: '',
}

/** Social profiles. Facebook is still missing (brief: the direct page URL is needed); empty values are not rendered. */
export const SOCIAL = {
  facebook: '',
  instagram: 'https://www.instagram.com/w3_ngo/',
  linkedin: 'https://www.linkedin.com/company/w3ngo/',
} as const

/** Bank details for one-off transfers — TODO: provided by the association. Nothing is shown until filled in. */
export const BANK: { holder: string; bank: string; accounts: { currency: string; iban: string }[]; swift: string } = {
  holder: '',
  bank: '',
  accounts: [],
  swift: '',
}

/** Online one-off payment link (provider to be chosen — e.g. Przelewy24, PayU, Stripe Payment Link). Empty = "coming soon". */
export const DONATE_URL = ''

/** Board portraits — square crops in /public/images/team/. Empty = placeholder. */
export const TEAM_PHOTOS: string[] = ['/images/team/barbara.jpg', '/images/team/tekla.jpg']

/** Third-party photos used on the site, with the attribution their licences require. */
export const PHOTOS = {
  hero: {
    src: '/images/warsaw-old-town.jpg',
    alt: { pl: 'Rynek Starego Miasta w Warszawie z pomnikiem Syrenki', hu: 'A varsói Óváros piactere a Szirén-szoborral', en: 'Warsaw Old Town Market Square with the Mermaid statue' },
    credit: 'Adrian Grycuk', license: 'CC BY-SA 3.0 PL', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en',
    source: 'https://commons.wikimedia.org/wiki/File:Pomnik_Syreny_i_strona_Dekerta_Rynek_Starego_Miasta_w_Warszawie_2020.jpg',
  },
  about: {
    src: '/images/lowicz-costume.jpg',
    alt: { pl: 'Haftowane stroje ludowe z Łowicza', hu: 'Hímzett łowiczi lengyel népviselet', en: 'Embroidered Łowicz folk costumes from Poland' },
    credit: 'Emilia Wiśniewska', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:%C5%81owicz_traditional_costume,_Poland_01.jpg',
  },
} as const
