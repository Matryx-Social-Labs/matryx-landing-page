"use client";

import { useEffect, useId, useRef, useState, type ComponentProps, type FormEvent, type Ref } from "react";

const SENT = "Thank you. We’ll be in touch.";
const NOT_SENT = "That didn’t send. Try again, or write to contact@matrixsociallabs.com.";

type FormError = { message: string; field?: string };
type FormState = { status: "idle" | "sending" | "sent" | "error"; error?: FormError };

async function post(url: string, body: Record<string, unknown>): Promise<FormError | undefined> {
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (res.ok) return undefined;
    // What the person can act on: a field to correct, or a wait. Anything else is ours, and the way out is the address.
    const { error, field } = (await res.json().catch(() => ({}))) as { error?: string; field?: string };
    return error && (res.status === 400 || res.status === 429) ? { message: error, field } : { message: NOT_SENT };
  } catch {
    return { message: NOT_SENT };
  }
}

type FieldProps = { label: string; error?: string } & (({ rows?: undefined } & ComponentProps<"input">) | ({ rows: number } & ComponentProps<"textarea">));

/** A labelled field; with `rows` it takes more than one line. Its error stands under it and is read with it. */
export function Field({ label, error, className = "", ...control }: FieldProps) {
  const id = useId();
  const shared = { id, className: "field", "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${id}-error` : undefined };
  return (
    <div className={`grid content-start gap-2 ${className}`}>
      <label htmlFor={id} className="text-small font-bold">
        {label}
      </label>
      {control.rows === undefined ? <input {...control} {...shared} /> : <textarea {...control} {...shared} />}
      {error ? (
        <p id={`${id}-error`} className="text-small font-bold text-ember-deep">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** The contact form as it looks in one state. `ContactForm` below gives it its behaviour. */
export function ContactFormView({ state, ref, onSubmit }: { state: FormState; ref?: Ref<HTMLFormElement>; onSubmit?: (event: FormEvent<HTMLFormElement>) => void }) {
  const { status, error } = state;
  const trap = useId();
  const readOnly = status === "sending"; // words added now would be cleared without being sent
  const errorFor = (field: string) => (error?.field === field ? error.message : undefined);
  const said = status === "sent" ? SENT : error && !error.field ? error.message : "";
  return (
    // `post`: sent before the script is ready, the words must not end up in the address.
    <form ref={ref} method="post" onSubmit={onSubmit} className="relative grid gap-6 sm:grid-cols-2">
      <p className="text-small text-quiet sm:col-span-2">All three fields are required.</p>
      <Field label="Name" name="name" required minLength={2} maxLength={100} autoComplete="name" readOnly={readOnly} error={errorFor("name")} />
      <Field label="Email" name="email" type="email" required maxLength={254} autoComplete="email" readOnly={readOnly} error={errorFor("email")} />
      <Field
        label="Message"
        name="message"
        rows={5}
        required
        minLength={10}
        maxLength={5000}
        readOnly={readOnly}
        placeholder="Tell us about your event, your venue, or the idea."
        error={errorFor("message")}
        className="sm:col-span-2"
      />
      {/* Honeypot: off-screen, not display:none, so bots fill it and people never meet it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={trap}>Leave this empty</label>
        <input id={trap} name="contact_ref" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:col-span-2">
        {/* Not `disabled` while it sends: that would drop the keyboard's place on the page. */}
        <button type="submit" aria-disabled={status === "sending" || undefined} className="btn btn-ember">
          {status === "sending" ? "Sending…" : "Send"}
        </button>
        <p className="flex-[1_1_16rem] text-small text-quiet">
          We use your email only to reply to you. Privacy:{" "}
          <a className="link" href="https://www.blendn.app/privacy">
            www.blendn.app/privacy
          </a>
          .
        </p>
      </div>
      {/* Always in the page, so a screen reader is already listening when the words arrive. */}
      <p role="status" className={`scroll-mb-6 text-small font-bold sm:col-span-2 ${status === "error" ? "text-ember-deep" : ""} ${said ? "" : "-mt-6"}`}>
        {status === "sending" ? <span className="sr-only">Sending…</span> : said}
      </p>
    </form>
  );
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<FormState>({ status: "idle" });

  // Once the answer is on the page: the field to correct takes focus, or what we say comes into view.
  useEffect(() => {
    if (state.status !== "sent" && state.status !== "error") return;
    const field = state.error?.field && form.current?.elements.namedItem(state.error.field);
    if (field instanceof HTMLElement) {
      field.blur(); // it may have focus already (Enter was pressed in it), and then nothing would be read out
      field.focus();
    } else form.current?.querySelector("[role=status]")?.scrollIntoView({ block: "nearest" });
  }, [state]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.status === "sending") return;
    const data = new FormData(event.currentTarget);
    setState({ status: "sending" });
    const error = await post("/api/contact", {
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
      contact_ref: data.get("contact_ref"),
    });
    setState(error ? { status: "error", error } : { status: "sent" });
    if (!error) form.current?.reset();
  }

  return (
    <>
      <noscript>
        <style>{"noscript + form{display:none}"}</style>
        <p>
          This form needs JavaScript. Without it, write to{" "}
          <a className="link" href="mailto:contact@matrixsociallabs.com">
            contact@matrixsociallabs.com
          </a>
          .
        </p>
      </noscript>
      <ContactFormView state={state} ref={form} onSubmit={onSubmit} />
    </>
  );
}
