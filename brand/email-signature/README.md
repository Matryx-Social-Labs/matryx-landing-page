# Email signatures

One HTML file per founder plus a studio-only version, generated from
`lib/email.ts` (`signatureHtml`) so they match the emails the site sends. The
lockup is hosted at `https://www.matrixsociallabs.com/brand/msl-lockup-ink-600.png`,
so nothing needs attaching.

| File | For |
|---|---|
| `sagar.html` | Sagar Kishore — Founder & CEO |
| `hemanth.html` | Hemanth Ramesh — Co-founder & CTO |
| `likhith.html` | Likhith Gowda — Co-founder & COO |
| `studio.html` | contact@ / shared inboxes |

## Install

**Gmail / Google Workspace** — open the `.html` file in a browser, select all
(⌘A), copy (⌘C). Gmail → ⚙ → *See all settings* → *Signature* → *Create new*
→ paste → set as default for new emails and replies → *Save changes*. Gmail
keeps the hosted image; if it shows a broken image, the site had not deployed
yet — retry after https://www.matrixsociallabs.com/brand/msl-lockup-ink-600.png
loads.

**Apple Mail** — Mail → Settings → Signatures → `+`, then paste the same
selection. Untick *Always match my default message font*.

**Outlook (web)** — Settings → Mail → Compose and reply → paste.

## Rules

- Don't add quotes, banners or a second logo. The lockup is the logo.
- Plain-text fallback, if a client strips HTML:

```
—
Sagar Kishore · Founder & CEO
Matrix Social Labs — Digital products with a heartbeat.
matrixsociallabs.com · sagar.kishore@matrixsociallabs.com
Matryx Social Labs Private Limited · Bengaluru, India
```

Regenerate after any change to `signatureHtml` (see the commit that added
this folder for the four-line script).
