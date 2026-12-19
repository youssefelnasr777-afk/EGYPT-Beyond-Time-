import { NextResponse, type NextRequest } from 'next/server';
import { LOCALE_COOKIE, isLocale } from '@/lib/i18n';
import { SESSION_COOKIE, verifySession } from '@/lib/server/session';

const PUBLIC_FILE = /\.[a-z0-9]+$/i;
const YEAR = 60 * 60 * 24 * 365;

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Admin area: require a valid session (pages re-check on the server too)
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    const ok = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);
    if (!ok) return NextResponse.redirect(new URL('/admin/login', req.url));
    const res = NextResponse.next();
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    res.headers.set('Cache-Control', 'no-store');
    return res;
  }
  const saved = req.cookies.get(LOCALE_COOKIE)?.value;

  // "/" → remembered language, otherwise show the language chooser (first visit)
  if (pathname === '/') {
    if (isLocale(saved)) return NextResponse.redirect(new URL(`/${saved}`, req.url));
    return NextResponse.next();
  }

  const first = pathname.split('/')[1];
  if (isLocale(first)) {
    const res = NextResponse.next();
    // Remember the language only on real page loads — never on link prefetches or client-side RSC requests
    const isDocument = !req.headers.get('rsc') && !req.headers.get('next-router-prefetch') && req.headers.get('purpose') !== 'prefetch';
    if (isDocument && saved !== first) res.cookies.set(LOCALE_COOKIE, first, { path: '/', maxAge: YEAR, sameSite: 'lax' });
    return res;
  }

  // Unknown top-level path (not admin/api/assets) → send to the localized version
  if (first !== 'admin' && first !== 'api' && !PUBLIC_FILE.test(pathname)) {
    const lang = isLocale(saved) ? saved : 'ar';
    return NextResponse.redirect(new URL(`/${lang}${pathname}`, req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/|favicon.ico|icon.svg|robots.txt|sitemap.xml|og.png|manifest.webmanifest).*)'],
};
