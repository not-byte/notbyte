import { NextResponse, type NextRequest } from "next/server";
import { isLocale, localeCookie, localize, preferredLocale, translations } from "@/lib/i18n";

// Only use a country code supplied by the reverse proxy. No IP lookups in the browser.
function countryCode(headers: Headers) {
    const configured = process.env.NOTBYTE_COUNTRY_HEADER;
    if (configured) return headers.get(configured);
    return (
        headers.get("cf-ipcountry") ??
        headers.get("x-vercel-ip-country") ??
        headers.get("cloudfront-viewer-country") ??
        headers.get("x-country-code")
    );
}

export function proxy(request: NextRequest) {
    const url = request.nextUrl.clone();
    const prefix = url.pathname.split("/")[1];
    const explicit = isLocale(prefix);
    const path = explicit ? url.pathname.slice(prefix.length + 1) : url.pathname;
    const stage = path.match(/^\/how-we-build\/(brief|build|test|fix|verify|review|deploy|monitor)$/)?.[1];
    const person = path.match(/^\/profiles\/([^/]+)$/)?.[1];
    const member = person && new Map([
        ["Pawel_Linek", "development"], ["Lukasz_Ganczaryk", "testing"], ["Przemyslaw_Szymanski", "release"],
    ]).get(person);
    const oldImage = path.match(/^\/projects\/(tournament|post_manager|eureka)\/opengraph-image$/);
    if (explicit && oldImage) {
        url.pathname = `/cards/${prefix}--projects--${oldImage[1]}.png`;
        return NextResponse.redirect(url, 308);
    }
    if (explicit && !stage && !member) return NextResponse.next();

    const lang = explicit ? prefix : preferredLocale(
        request.cookies.get(localeCookie)?.value,
        countryCode(request.headers),
    );
    const target = stage ? "/how-we-build" : member ? "/" : path;
    const available = translations(target);
    url.pathname = localize(available.includes(lang) ? lang : available[0], target);
    if (stage) url.hash = stage === "verify" ? "review" : stage;
    if (member) url.hash = "team-" + member;
    if (explicit) return NextResponse.redirect(url, 308);
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
}

export const config = {
    matcher: ["/", "/((?!api/|_next/|.*\\..*).*)"],
};
