export type PitchAccess = "open" | "gated" | "locked";

// The pitch holds the ask and the use of funds. With a password it is gated.
// Without one, production is locked (no password opens it) so a missing
// variable never publishes it; previews and local stay open to test the page.
export function pitchAccess(vercelEnv: string | undefined, password: string | undefined): PitchAccess {
  if (password) return "gated";
  return vercelEnv === "production" ? "locked" : "open";
}

let warned = false;

// Server only (reads process.env). The site deploys only to Vercel, which sets
// VERCEL_ENV; a host without it counts as local. The page and the unlock route
// both decide through here. Logs once per instance when production is locked,
// so the missing variable shows in the log.
export function pitchAccessNow(): PitchAccess {
  const access = pitchAccess(process.env.VERCEL_ENV, process.env.PITCH_PASSWORD);
  if (access === "locked" && !warned) {
    warned = true;
    console.error("pitch: PITCH_PASSWORD is unset on production; the page is locked");
  }
  return access;
}
