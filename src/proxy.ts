import { NextResponse, type NextRequest } from "next/server";
import { isLocale, localeCookie, localize, preferredLocale, translations } from "@/lib/i18n";

// Only use a country code supplied by the reverse proxy. No IP lookups in the browser.
function countryCode(headers: Headers) {
  const configured = process.env.NOTBYTE_COUNTRY_HEADER;
  if (configured) return headers.get(configured);
  return headers.get("cf-ipcountry")
    ?? headers.get("x-vercel-ip-country")
    ?? headers.get("cloudfront-viewer-country")
    ?? headers.get("x-country-code");
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  if (isLocale(url.pathname.split("/")[1])) return NextResponse.next();

  const lang = preferredLocale(request.cookies.get(localeCookie)?.value, countryCode(request.headers));
  const available = translations(url.pathname);
  url.pathname = localize(available.includes(lang) ? lang : available[0], url.pathname);
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/((?!api/|_next/|.*\\..*).*)"],
};
