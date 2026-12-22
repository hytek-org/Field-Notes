import { NextRequest, NextResponse } from "next/server";
import { isLocale, selectLocale } from "./lib/i18n";

const MARKETING_PATHS = new Set([
  "/",
  "/features",
  "/how-it-works",
  "/showcase",
  "/integrations",
  "/customization",
  "/documentation",
  "/about",
  "/contact",
]);

function isMarketingPath(pathname: string) {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return (
    MARKETING_PATHS.has(normalized) ||
    normalized.startsWith("/documentation/")
  );
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const firstSegment = pathname.split("/")[1];

  if (isMarketingPath(pathname) || isLocale(firstSegment)) {
    return NextResponse.next();
  }

  const locale = selectLocale(request.headers.get("accept-language"));

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|images|marketing|favicon.ico|icon.png|robots.txt|sitemap.xml).*)",
  ],
};
