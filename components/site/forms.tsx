"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

async function post(url: string, body: Record<string, unknown>): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (res.ok) return { ok: true };
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    return { ok: false, error: data.error };
  } catch {
    return { ok: false };
  }
}

function Message({ status, error, success }: { status: Status; error?: string; success: string }) {
  if (status !== "success" && status !== "error") return null;
  const tone = status === "success" ? "text-ink" : "text-[#b42318]";
  return (
    <p className={`text-sm font-bold ${tone}`} role="status">
      {status === "success" ? success : error ?? "Something went wrong. Please try again."}
    </p>
  );
}

const paperInput = "rounded-xl border border-paper-line bg-paper px-4 py-3 text-ink";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("submitting");
    const result = await post("/api/contact", {
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
      contact_ref: data.get("contact_ref"),
    });
    setError(result.error);
    setStatus(result.ok ? "success" : "error");
    if (result.ok) form.reset();
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-paper-line bg-paper-2 p-6">
      <div className="grid gap-5">
        <label className="grid gap-2 text-sm font-bold text-ink" htmlFor="contact-name">
          Name
          <input id="contact-name" name="name" required minLength={2} maxLength={100} autoComplete="name" className={paperInput} />
        </label>
        <label className="grid gap-2 text-sm font-bold text-ink" htmlFor="contact-email">
          Email
          <input id="contact-email" name="email" type="email" required autoComplete="email" className={paperInput} />
        </label>
        <label className="grid gap-2 text-sm font-bold text-ink" htmlFor="contact-message">
          Message
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={5}
            placeholder="Tell us about your event, your venue, or the idea."
            className={paperInput}
          />
        </label>
        {/* Honeypot: off-screen, not display:none, so bots fill it and people never meet it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="contact-ref">Leave this empty</label>
          <input id="contact-ref" name="contact_ref" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>
        <button type="submit" disabled={status === "submitting"} className="btn btn-ember disabled:opacity-60">
          {status === "submitting" ? "Sending…" : "Send"}
        </button>
        <p className="text-sm leading-6 text-ink-2">
          We use your email only to reply to you. Privacy:{" "}
          <a className="font-bold text-ink underline underline-offset-4" href="https://www.blendn.app/privacy">
            www.blendn.app/privacy
          </a>
          .
        </p>
        <Message status={status} error={error} success="Thank you — we'll be in touch." />
      </div>
    </form>
  );
}
