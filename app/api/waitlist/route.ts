import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { FROM, INBOX, renderEmail } from "@/lib/email";

// Same shape as app/api/contact/route.ts: in-memory per-IP limit, sanitise,
// validate, one mail to the studio inbox and one acknowledgement to the person.
// The inbox is the list for now — it doubles as the Android tester list later,
// when Play's invite-only track needs every email added by hand.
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
    const when = new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

    const internal = renderEmail({
      subject: `Waitlist: ${email}`,
      kicker: "Waitlist",
      preheader: `${platform} · ${city}`,
      rows: [
        ["Email", email],
        ["Phone", platform],
        ["City", city],
        ["When", `${when} IST`],
        ["IP", ip],
      ],
      footnote: "Android signups go on the Play internal-testing list when the time comes; iPhone signups get the TestFlight link.",
      signature: false,
    });
    const sent = await resend.emails.send({ from: FROM, to: INBOX, replyTo: email, subject: internal.subject, html: internal.html, text: internal.text });
    if (sent.error) {
      console.error("Resend error:", sent.error);
      return NextResponse.json({ error: "Could not save your place. Please try again later." }, { status: 500 });
    }

    const ack = renderEmail({
      subject: "You're on the list.",
      kicker: "Blend'n · early access",
      preheader: `We'll write once, when Blend'n opens in ${city}.`,
      paragraphs: [
        `That's it — you're on the Blend'n list for ${city}, on ${platform}. We'll email you exactly once, when it opens in your city. Nothing else, no newsletter.`,
        "Blend'n is a way to approach someone at an event without the risk of being turned down: everyone in the room is verified to be there, nobody sees your name until you both want them to, and a conversation only opens when both of you have said yes.",
      ],
      cta: { label: "How Blend'n works", href: "https://www.matrixsociallabs.com/#how" },
      footnote: "Run events or own a venue? Reply to this email — that's how the first rooms get started.",
    });
    const acked = await resend.emails.send({ from: FROM, to: email, replyTo: INBOX, subject: ack.subject, html: ack.html, text: ack.text });
    if (acked.error) console.error("Resend ack error:", acked.error);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Waitlist error:", error);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
