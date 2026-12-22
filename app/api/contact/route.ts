import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { FROM, INBOX, renderEmail } from "@/lib/email";
import { isHoneypotFilled } from "@/lib/honeypot";

// Simple in-memory rate limiting (for production, use Redis or similar)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 3; // Max 3 requests per minute per IP

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }
  if (record.count >= MAX_REQUESTS_PER_WINDOW) return false;
  record.count++;
  return true;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().replace(/[<>]/g, "").slice(0, max) : "");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SENT = { success: true, message: "Your message has been sent successfully! We’ll get back to you soon." };

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || request.headers.get("x-real-ip") || "unknown";
    if (!checkRateLimit(ip)) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }

    const body = await request.json();
    // A bot gets the same answer as a person, so it has nothing to tune against.
    if (isHoneypotFilled(body)) {
      console.warn("contact: honeypot filled, nothing sent");
      return NextResponse.json(SENT, { status: 200 });
    }
    const name = clean(body.name, 100);
    const email = clean(body.email, 254).toLowerCase();
    const message = clean(body.message, 5000);

    if (name.length < 2) return NextResponse.json({ error: "Name must be between 2 and 100 characters", field: "name" }, { status: 400 });
    if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Please provide a valid email address", field: "email" }, { status: 400 });
    if (message.length < 10) return NextResponse.json({ error: "Message must be between 10 and 5000 characters", field: "message" }, { status: 400 });

    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured");
      return NextResponse.json({ error: "Email service is not configured. Please contact support." }, { status: 500 });
    }

    // Constructed per request: `new Resend()` throws without a key, and the key
    // is a runtime secret that is empty during a CI `vercel build`.
    const resend = new Resend(process.env.RESEND_API_KEY);
    const when = new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

    const internal = renderEmail({
      subject: `Contact: ${name}`,
      kicker: "Contact form",
      preheader: message.slice(0, 120),
      rows: [
        ["Name", name],
        ["Email", email],
        ["Message", message],
        ["When", `${when} IST`],
        ["IP", ip],
      ],
      footnote: "Reply to this email and it goes straight to them.",
      signature: false,
    });

    const sent = await resend.emails.send({
      from: FROM,
      to: INBOX,
      replyTo: email,
      subject: internal.subject,
      html: internal.html,
      text: internal.text,
    });
    if (sent.error) {
      console.error("Resend error:", sent.error);
      return NextResponse.json({ error: "Failed to send email. Please try again later." }, { status: 500 });
    }

    // The acknowledgement is best-effort: the message is already in the inbox,
    // so a failure here is logged, not surfaced.
    const ack = renderEmail({
      subject: `Thanks, ${name.split(" ")[0]} — we got your message.`,
      kicker: "Matrix Social Labs",
      preheader: "We read every message ourselves and will write back soon.",
      paragraphs: [
        "Thanks for writing to us. One of the three of us reads every message and we’ll reply from this address, usually within a couple of days.",
        "For reference, here’s what you sent:",
      ],
      rows: [["Your message", message]],
      cta: { label: "See what we’re building", href: "https://www.matrixsociallabs.com/#blendn" },
      footnote: "If you need to add anything, just reply to this email.",
    });
    const acked = await resend.emails.send({ from: FROM, to: email, replyTo: INBOX, subject: ack.subject, html: ack.html, text: ack.text });
    if (acked.error) console.error("Resend ack error:", acked.error);

    return NextResponse.json(SENT, { status: 200 });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "An unexpected error occurred. Please try again later." }, { status: 500 });
  }
}
