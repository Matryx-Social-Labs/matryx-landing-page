import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Same shape as app/api/contact/route.ts: in-memory per-IP limit, sanitise,
// validate, one Resend mail to the studio inbox. The list is the inbox for
// now — it doubles as the Android tester list later, when Play's invite-only
// track needs every email added by hand.
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 3;

function allow(ip: string): boolean {
  const now = Date.now();
  const rec = rateLimitMap.get(ip);
  if (!rec || now > rec.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + WINDOW_MS });
    return true;
  }
  if (rec.count >= MAX_PER_WINDOW) return false;
  rec.count++;
  return true;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().replace(/[<>]/g, "").slice(0, max) : "");
const PLATFORMS = new Set(["iPhone", "Android"]);

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || request.headers.get("x-real-ip") || "unknown";
    if (!allow(ip)) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }

    const body = await request.json();
    const email = clean(body.email, 254).toLowerCase();
    const city = clean(body.city, 80) || "Bengaluru";
    const platform = clean(body.platform, 16);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please provide a valid email address" }, { status: 400 });
    }
    if (!PLATFORMS.has(platform)) {
      return NextResponse.json({ error: "Pick iPhone or Android" }, { status: 400 });
    }
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured");
      return NextResponse.json({ error: "Email service is not configured. Please contact support." }, { status: 500 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from: "Matrix Social Labs <contact@matrixsociallabs.com>",
      to: process.env.CONTACT_EMAIL || "contact@matrixsociallabs.com",
      replyTo: email,
      subject: `📝 Waitlist: ${email} · ${platform} · ${city}`,
      text: `New waitlist signup\n\nEmail: ${email}\nPhone: ${platform}\nCity: ${city}\nWhen: ${new Date().toISOString()}\nIP: ${ip}\n\nAndroid signups go on the Play internal-testing list when the time comes; iPhone signups get the TestFlight link.`,
    });

    if (result.error) {
      console.error("Resend error:", result.error);
      return NextResponse.json({ error: "Could not save your place. Please try again later." }, { status: 500 });
    }
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Waitlist error:", error);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
