import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { pitchAccessNow } from "@/lib/pitch-gate";
import { PITCH_HOST, PITCH_URL } from "@/lib/site";

export const PITCH_COOKIE = "pitch-ok";

// A courtesy gate, not security: the page holds the ask and the use of funds,
// and a shared word keeps it off search and out of casual forwarding. If
// PITCH_PASSWORD is unset, production is locked (no password opens it) and
// previews and local are public (lib/pitch-gate.ts).
//
// The form posts here from whichever host showed it, so the redirect and the
// cookie stay on that host: `/` on pitch.matrixsociallabs.com, `/pitch` on
// localhost and previews. The cookie is host-only (no Domain), so it never
// reaches the company site.
export async function POST(request: NextRequest) {
  const expected = process.env.PITCH_PASSWORD ?? "";
  const form = await request.formData();
  const given = String(form.get("password") ?? "");
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const url = host === PITCH_HOST ? new URL(PITCH_URL) : new URL("/pitch", request.url);

  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  const ok = pitchAccessNow() === "gated" && a.length === b.length && timingSafeEqual(a, b);

  if (!ok) {
    url.searchParams.set("wrong", "1");
    return NextResponse.redirect(url, 303);
  }
  const res = NextResponse.redirect(url, 303);
  res.cookies.set(PITCH_COOKIE, "1", { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 60 * 60 * 24 * 7 });
  return res;
}
