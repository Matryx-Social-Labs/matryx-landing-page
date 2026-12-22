/**
 * One email template for everything the site sends, in the site's own brand:
 * paper, ink, an ember rule, the Pulse M, and the studio signature.
 *
 * Email HTML is written the old way on purpose — tables, inline styles, a
 * hosted PNG rather than SVG, system-font fallbacks — because that is what
 * Gmail, Outlook and Apple Mail actually render. Every string that came from
 * a form goes through `esc` before it reaches the HTML; a contact form is an
 * HTML-injection vector into the studio's own inbox otherwise.
 */

// The www host is canonical; the apex 308s to it and not every mail client follows redirects for images.
export const SITE = "https://www.matrixsociallabs.com";
export const FROM = "Matrix Social Labs <contact@matrixsociallabs.com>";
export const INBOX = process.env.CONTACT_EMAIL || "contact@matrixsociallabs.com";

const PAPER = "#F6F1E8";
const PAPER_2 = "#EDE6DA";
const INK = "#14110E";
const INK_2 = "#5C544B";
const EMBER = "#E4572E";
const LINE = "#DDD5C8";
const FONT = "Manrope, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO = "'JetBrains Mono', SFMono-Regular, Menlo, Consolas, monospace";

export function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** The default studio signature — the same block founders paste into Gmail. */
export const SIGNATURE_TEXT = [
  "—",
  "Matrix Social Labs",
  "Digital products with a heartbeat.",
  "matrixsociallabs.com · contact@matrixsociallabs.com",
  "Matryx Social Labs Private Limited · Bengaluru, India",
].join("\n");

export function signatureHtml(person?: { name: string; title: string; email: string }): string {
  const who = person
    ? `<p style="margin:0 0 14px;font:700 15px/1.4 ${FONT};color:${INK}">${esc(person.name)}<br>
         <span style="font:500 12px/1.6 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:${INK_2}">${esc(person.title)}</span></p>`
    : "";
  const mail = person?.email ?? "contact@matrixsociallabs.com";
  return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse">
  <tr><td style="padding:0 0 12px">${who}
    <img src="${SITE}/brand/msl-lockup-ink-600.png" width="180" height="53" alt="Matrix Social Labs" style="display:block;border:0;width:180px;height:53px">
  </td></tr>
  <tr><td style="font:500 13px/1.7 ${FONT};color:${INK_2}">
    Digital products with a heartbeat.<br>
    <a href="${SITE}" style="color:${INK};text-decoration:none">matrixsociallabs.com</a> ·
    <a href="mailto:${esc(mail)}" style="color:${INK};text-decoration:none">${esc(mail)}</a><br>
    <span style="font:500 11px/1.7 ${MONO};letter-spacing:.06em;color:${INK_2}">Matryx Social Labs Private Limited · Bengaluru, India</span>
  </td></tr>
</table>`;
}

export type EmailSpec = {
  /** Subject line; also the first heading. */
  subject: string;
  /** Hidden first line shown in inbox previews. */
  preheader?: string;
  /** Small mono line above the heading, e.g. "Contact form". */
  kicker?: string;
  /** Paragraphs, already plain text — escaped here. */
  paragraphs?: string[];
  /** Label/value rows rendered as a table (form fields, metadata). */
  rows?: [string, string][];
  /** One optional button. */
  cta?: { label: string; href: string };
  /** Hand-off line under the CTA, e.g. "Just reply to this email." */
  footnote?: string;
  /** Signature block. `false` for internal notifications. */
  signature?: boolean;
};

export function renderEmail(spec: EmailSpec): { subject: string; html: string; text: string } {
  const paragraphs = (spec.paragraphs ?? []).map((p) => `<p style="margin:0 0 16px;font:500 16px/1.65 ${FONT};color:${INK}">${esc(p)}</p>`).join("");

  const rows = spec.rows?.length
    ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;margin:8px 0 20px;background:${PAPER_2};border-radius:12px">
        ${spec.rows
          .map(
            ([k, v]) => `<tr>
          <td style="padding:12px 16px;border-bottom:1px solid ${LINE};font:700 11px/1.5 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:${INK_2};white-space:nowrap;vertical-align:top">${esc(k)}</td>
          <td style="padding:12px 16px;border-bottom:1px solid ${LINE};font:500 15px/1.6 ${FONT};color:${INK};white-space:pre-wrap;word-break:break-word">${esc(v)}</td>
        </tr>`,
          )
          .join("")}
      </table>`
    : "";

  const cta = spec.cta
    ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 20px"><tr>
        <td style="background:${EMBER};border-radius:999px">
          <a href="${esc(spec.cta.href)}" style="display:inline-block;padding:14px 24px;font:700 15px/1 ${FONT};color:${PAPER};text-decoration:none">${esc(spec.cta.label)}</a>
        </td></tr></table>`
    : "";

  const footnote = spec.footnote ? `<p style="margin:0 0 20px;font:500 14px/1.6 ${FONT};color:${INK_2}">${esc(spec.footnote)}</p>` : "";
  const kicker = spec.kicker ? `<p style="margin:0 0 14px;font:700 11px/1.5 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:${INK_2}">${esc(spec.kicker)}</p>` : "";
  const signature = spec.signature === false ? "" : `<tr><td style="padding:24px 40px 8px;border-top:1px solid ${LINE}">${signatureHtml()}</td></tr>`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(spec.subject)}</title>
</head>
<body style="margin:0;padding:0;background:${PAPER}">
${spec.preheader ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${PAPER}">${esc(spec.preheader)}</div>` : ""}
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;background:${PAPER}">
  <tr><td align="center" style="padding:32px 16px">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="border-collapse:collapse;max-width:600px;width:100%">
      <tr><td style="padding:8px 40px 24px">
        <img src="${SITE}/brand/msl-mark-ink-512.png" width="44" height="44" alt="Matrix Social Labs" style="display:block;border:0;width:44px;height:44px">
      </td></tr>
      <tr><td style="padding:0 40px">
        ${kicker}
        <h1 style="margin:0 0 20px;font:600 28px/1.2 Georgia,'Times New Roman',serif;letter-spacing:-.01em;color:${INK}">${esc(spec.subject)}</h1>
        <div style="height:1px;background:${LINE};margin:0 0 24px"><div style="width:96px;height:1px;background:${EMBER}"></div></div>
        ${paragraphs}
        ${rows}
        ${cta}
        ${footnote}
      </td></tr>
      ${signature}
      <tr><td style="padding:20px 40px 8px;font:500 11px/1.7 ${MONO};color:${INK_2}">
        Sent from matrixsociallabs.com. Registered office: No 12, 11th Cross, Bendre Nagar, Banashankari 2nd Stage, Bengaluru 560070, India.
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;

  const text = [
    spec.kicker ? spec.kicker.toUpperCase() : null,
    spec.subject,
    "",
    ...(spec.paragraphs ?? []),
    spec.rows?.length ? "" : null,
    ...(spec.rows ?? []).map(([k, v]) => `${k}: ${v}`),
    spec.cta ? `\n${spec.cta.label}: ${spec.cta.href}` : null,
    spec.footnote ?? null,
    spec.signature === false ? null : `\n${SIGNATURE_TEXT}`,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  return { subject: spec.subject, html, text };
}

/** What we send back to everyone who writes to us: the same words each time. */
export const acknowledgement = () =>
  renderEmail({
    subject: "Thanks, we got your message.",
    kicker: "Matrix Social Labs",
    preheader: "We read every message ourselves and will write back soon.",
    paragraphs: ["Thanks for writing to us. One of the three of us reads every message and we’ll reply from this address, usually within a couple of days."],
    cta: { label: "See what we’re building", href: `${SITE}/#blendn` },
    footnote: "If you need to add anything, just reply to this email.",
  });
