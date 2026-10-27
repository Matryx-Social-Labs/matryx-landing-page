// The hosts this one deployment answers to. www is canonical: the apex 308s
// to it at the domain level, and the email templates already link to it.
export const SITE_URL = "https://www.matrixsociallabs.com";
export const MAIN_HOSTS = new Set(["matrixsociallabs.com", "www.matrixsociallabs.com"]);

// The investor pitch lives on its own host; /pitch on any main host 308s here.
export const PITCH_HOST = "pitch.matrixsociallabs.com";
export const PITCH_URL = `https://${PITCH_HOST}/`;

// Blend'n's own site: attendee conversion (download, early access) lives there.
export const BLENDN_URL = "https://www.blendn.app/";

/**
 * Where a non-pitch path on the pitch host goes: the same path on the company
 * site, never anywhere else. The path is set on a URL that already has the
 * site's origin (so `//evil.com` or `/\evil.com` stay paths, not hosts), and
 * the origin is checked before anyone is sent there.
 */
export function siteUrlFor(pathname: string, search = ""): URL {
  const dest = new URL(SITE_URL);
  dest.pathname = pathname.replace(/^[/\\]+/, "/");
  dest.search = search;
  return dest.origin === new URL(SITE_URL).origin ? dest : new URL(SITE_URL);
}
