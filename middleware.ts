import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

let locales = ["en", "de"];
let defaultLocale = "de"; // Deine Standardsprache

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Prüfen, ob der Pfad bereits eine Locale hat
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // Redirect, wenn keine Locale vorhanden ist
  const locale = defaultLocale;
  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    // Überspringe interne Pfade (_next, api, assets)
    '/((?!_next|api|favicon.ico|.*\\..*).*)',
  ],
};