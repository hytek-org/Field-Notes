import { NextRequest, NextResponse } from "next/server";

const supportedLocales = ["en", "hi"];

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const firstSegment = pathname.split("/")[1];

  if (supportedLocales.includes(firstSegment)) {
    return NextResponse.next();
  }

  const acceptLanguage =
    request.headers.get("accept-language")?.toLowerCase() ?? "";

  const locale = acceptLanguage.startsWith("hi") ? "hi" : "en";

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|images|favicon.ico|icon.png|robots.txt|sitemap.xml).*)",
  ],
};
