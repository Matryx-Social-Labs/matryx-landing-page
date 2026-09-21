import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const PITCH_COOKIE = "pitch-ok";

// A courtesy gate, not security: the page holds the ask and the use of funds,
// and a shared word keeps it off search and out of casual forwarding. If
// PITCH_PASSWORD is unset the page is simply public.
export async function POST(request: NextRequest) {
  const expected = process.env.PITCH_PASSWORD ?? "";
  const form = await request.formData();
  const given = String(form.get("password") ?? "");
  const url = new URL("/pitch", request.url);

  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  const ok = expected.length > 0 && a.length === b.length && timingSafeEqual(a, b);

  if (!ok) {
    url.searchParams.set("wrong", "1");
    return NextResponse.redirect(url, 303);
  }
  const res = NextResponse.redirect(url, 303);
  res.cookies.set(PITCH_COOKIE, "1", { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 60 * 60 * 24 * 7 });
  return res;
}
