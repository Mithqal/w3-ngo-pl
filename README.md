# Wiosenny Wiatr Wieje (W3) — website, Phase 1

Trilingual (PL / HU / EN) site for the Hungarian–Polish non-profit association **WIOSENNY WIATR WIEJE**, built from the
"Weboldal-koncepció és fejlesztési brief" (final v3).

- **Stack:** Next.js 16 (App Router), React 19, plain CSS — hosted on Vercel (Hobby / free).
- **Languages:** `/pl` (default), `/hu`, `/en`, each with localized URLs (`/hu/rolunk`, `/pl/o-nas`, `/en/about` …).
  The language switcher always goes to the same page in the other language. `/` redirects by browser language.
- **Design:** brief palette (cream `#F7F3EA`/`#F0ECE4`, red `#B71F21`/`#8E1719`, green `#346442`/`#24472F`, graphite `#3B3B3B`),
  Newsreader (serif) + Inter, self-hosted in `public/fonts/`. The logo (`public/w3-logo.svg`) is the supplied vector, unchanged
  except for a tighter viewBox crop.
- **Responsive / type:** fluid `clamp()` gutters and spacing, svh units, safe-area insets, hover/pointer queries (from
  hid-civic-network), plus a rem-based fluid type scale (`--step--2 … --step-5` in `app/globals.css`) that follows both the
  viewport and the visitor's browser text-size setting.
- **Forms:** contact, join and per-event registration share one component and `POST /api/contact`, which emails the
  association through **Resend** (reply-to = sender) and sends the sender a confirmation in their language.
  Spam protection: honeypot, minimum fill time, per-IP rate limit. No database in Phase 1.
- **Search:** magnifier in the header (or press `/`) — client-side search over pages, events, projects and news in the current language.
- **SEO:** per-page titles/descriptions, canonical + hreflang, `sitemap.xml`, `robots.txt`, Open Graph image, JSON-LD (NGO, Event, NewsArticle).
- **Analytics:** Vercel Web Analytics — cookieless, so no cookie banner is needed (enable it in the Vercel project → Analytics).
- **Privacy policy:** `/pl/polityka-prywatnosci`, `/hu/adatvedelem`, `/en/privacy` (`lib/privacy.ts`) — draft, needs review before go-live.

## Content (Phase 1)

All copy lives in code until the Phase 2 admin:

| What | File |
| --- | --- |
| Interface text, About page, URLs | `lib/i18n.ts` |
| Events, projects, news, partner logos | `lib/content.ts` |
| Contact e-mail, socials, bank details, donation link, KRS/NIP | `lib/site.ts` |
| Privacy policy | `lib/privacy.ts` |

Photos: put files in `public/images/` and set `image: '/images/…'` on an item; without one, a branded placeholder is shown.
Items with `sample: true` are staging placeholders.

## Environment

See `.env.example`.

| Variable | Notes |
| --- | --- |
| `RESEND_API_KEY` | From resend.com (or the Vercel Resend integration). Without it the forms show the e-mail address instead. |
| `CONTACT_TO` | Inbox for submissions (default `kontakt@w3ngo.pl`). |
| `CONTACT_FROM` | Sender on a Resend-verified domain — verify `w3ngo.pl` in Resend (DNS records at VH.PL). |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL (default `https://w3ngo.pl`). |
| `NEXT_PUBLIC_STAGING` | `true` by default: noindex, banner, placeholders. Set `false` on the live site. |

## Still needed from the association (brief, section 9)

Portraits of Barbara and Tekla · hero and event photos · Facebook page URL · approved partner logos · bank account details ·
online payment provider · KRS / registered address · final default language · native review of the PL and EN texts.

## Phase 2 (not in this build)

Admin / CMS for events, projects, news, images, partner logos and translations; Student Hub. The content model in
`lib/content.ts` is shaped so a CMS can replace it without touching the pages.

## Develop

```bash
npm install
npm run dev
```
