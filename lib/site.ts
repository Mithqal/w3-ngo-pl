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
