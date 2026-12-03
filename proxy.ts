import { NextResponse, type NextRequest } from 'next/server'

// "/" sends visitors to their browser language when it is Hungarian, Polish or English; otherwise Polish (default).
export function proxy(request: NextRequest) {
  const accept = (request.headers.get('accept-language') || '').toLowerCase()
  const ranked = accept.split(',').map(p => p.trim().slice(0, 2))
  const lang = ranked.find(l => l === 'hu' || l === 'pl' || l === 'en') || 'pl'
  return NextResponse.redirect(new URL(`/${lang}`, request.url), 307)
}

export const config = { matcher: ['/'] }
