import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { MAIN_HOSTS, PITCH_HOST, PITCH_URL, SITE_URL } from "@/lib/site";

// Next 16 renamed the middleware convention to proxy; the behaviour is unchanged.
//
// One deployment, two front doors:
// - pitch.matrixsociallabs.com is the pitch's canonical home. `/` renders it,
//   `/pitch` folds back to `/`, files (icons, screens, founder photos) pass,
//   and any other page belongs to the company site.
// - On the main hosts `/pitch` moves permanently to the subdomain.
// Any other host (localhost, *.vercel.app previews) serves `/pitch` directly,
// so the page stays testable without DNS; `curl -H 'Host: pitch…'` exercises
// the subdomain rules locally.
const PITCH_PATH = /^\/pitch\/?$/;
const HAS_EXTENSION = /\.[a-z0-9]+$/i;

function noindex(res: NextResponse) {
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const { pathname, search } = request.nextUrl;

  if (host === PITCH_HOST) {
    if (pathname === "/") {
      const url = request.nextUrl.clone();
      url.pathname = "/pitch";
      return noindex(NextResponse.rewrite(url));
    }
    if (PITCH_PATH.test(pathname)) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return noindex(NextResponse.redirect(url, 308));
    }
    if (HAS_EXTENSION.test(pathname)) return noindex(NextResponse.next());
    return NextResponse.redirect(new URL(`${pathname}${search}`, SITE_URL), 308);
  }

  if (MAIN_HOSTS.has(host) && (PITCH_PATH.test(pathname) || pathname.startsWith("/pitch/"))) {
    return NextResponse.redirect(new URL(search, PITCH_URL), 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes — same-origin on whichever host called them)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
