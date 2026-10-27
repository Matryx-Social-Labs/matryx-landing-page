// Server-rendered; posts to /api/pitch-unlock, which sets the cookie and
// redirects back here. No JavaScript needed to get through.
export function PitchGate({ wrong }: { wrong: boolean }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-night px-5 py-16 text-ink">
      <form method="post" action="/api/pitch-unlock" className="w-full max-w-md rounded-2xl border border-night-line bg-paper p-8">
        <img src="/brand/msl-mark-ink.svg" alt="Matrix Social Labs" width="44" height="44" className="h-11 w-11" />
        <h1 className="mt-6 font-display text-3xl font-semibold leading-tight">This page is for investors we&apos;re talking to.</h1>
        <p className="mt-3 text-sm leading-6 text-ink-2">If that&apos;s you, you have the word. If not, contact@matrixsociallabs.com is the door.</p>
        <label className="mt-6 grid gap-2 text-sm font-bold" htmlFor="pitch-password">
          Password
          <input
            id="pitch-password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            autoFocus
            className="rounded-xl border border-paper-line bg-paper-2 px-4 py-3 font-normal text-ink"
          />
        </label>
        {wrong ? (
          <p className="mt-3 text-sm font-bold text-[#b42318]" role="alert">
            That isn&apos;t it. Try again.
          </p>
        ) : null}
        <button type="submit" className="btn btn-ember mt-6 w-full">
          Continue
        </button>
      </form>
    </main>
  );
}
