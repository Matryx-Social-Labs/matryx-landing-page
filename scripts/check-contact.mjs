// The acknowledgement mail no longer repeats the message, and the contact route takes JSON
// only (SCRUM-1704). Calls the route itself; fetch is a stand-in, so no mail leaves here.
// Run: npm run check:contact
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

// What the build does for the route's imports: "@/lib/x" and Next's extensionless entry.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "next/server") return next("next/server.js", context);
    if (specifier.startsWith("@/")) return next(new URL(`../${specifier.slice(2)}.ts`, import.meta.url).href, context);
    return next(specifier, context);
  },
});

process.env.RESEND_API_KEY = "test";
let mails = [];
globalThis.fetch = async (_url, { body }) => {
  mails.push(JSON.parse(body));
  return Response.json({ id: "test" });
};
const { POST } = await import("../app/api/contact/route.ts");

let caller = 0;
/** One request, from its own address so that the per-minute limit stays out of it. */
async function send(body, type = "application/json") {
  mails = [];
  const headers = { "Content-Type": type, "x-forwarded-for": `192.0.2.${++caller}` };
  const request = new Request("http://localhost/api/contact", { method: "POST", headers, body });
  const { status } = await POST(request);
  return { status, mails, read: request.bodyUsed };
}

const ONE = { name: "Markname Markson", email: "markmail@example.com", message: "Markmessage, a first message.", contact_ref: "" };
const TWO = { name: "Zed", email: "other@example.org", message: "Something else, and much longer.\nOver two lines, marktwo.", contact_ref: "" };
const one = await send(JSON.stringify(ONE));
const two = await send(JSON.stringify(TWO));

test("each message sends two mails: ours, then the acknowledgement", () => {
  for (const [sent, typed] of [[one, ONE], [two, TWO]]) {
    assert.equal(sent.status, 200);
    assert.equal(sent.mails.length, 2);
    assert.equal(sent.mails[1].to, typed.email);
  }
});

for (const part of ["subject", "html", "text"]) {
  test(`the acknowledgement's ${part} is the same for every message`, () => {
    assert.ok(one.mails[1][part]);
    assert.equal(one.mails[1][part], two.mails[1][part]);
  });
  test(`the acknowledgement's ${part} repeats no typed field`, () => {
    for (const typed of ["markname", "markson", "markmail", "markmessage"]) assert.ok(!one.mails[1][part].toLowerCase().includes(typed), `${typed} is in the ${part}`);
    for (const typed of ["other@", "something else", "marktwo"]) assert.ok(!two.mails[1][part].toLowerCase().includes(typed), `${typed} is in the ${part}`);
  });
}

test("the rest of the acknowledgement is the same too, but for who it goes to", () => {
  assert.deepEqual({ ...one.mails[1], to: null }, { ...two.mails[1], to: null });
});

test("the mail to our own inbox still carries every field", () => {
  const [ours] = one.mails;
  assert.equal(ours.subject, `Contact: ${ONE.name}`);
  assert.equal(ours.reply_to, ONE.email);
  for (const typed of [ONE.name, ONE.email, ONE.message]) for (const part of ["html", "text"]) assert.ok(ours[part].includes(typed), `${typed} is not in the ${part}`);
});

test("a body that is not sent as application/json gets 415, unread, and no mail", async () => {
  for (const type of ["text/plain", "application/x-www-form-urlencoded", "text/plain; application/json"]) {
    const { status, mails: sent, read } = await send(JSON.stringify(ONE), type);
    assert.deepEqual({ type, status, sent: sent.length, read }, { type, status: 415, sent: 0, read: false });
  }
});

test("a body that does not parse gets 400, and no mail", async () => {
  for (const body of ["{", "", "null"]) {
    const { status, mails: sent } = await send(body);
    assert.deepEqual({ body, status, sent: sent.length }, { body, status: 400, sent: 0 });
  }
});

test("application/json with a charset is taken", async () => {
  assert.equal((await send(JSON.stringify(ONE), "Application/JSON; charset=utf-8")).status, 200);
});
