// Blend’n's screens: the app rebuilt in components/live-phone, with its own tokens,
// words and motion (synced from the app's source by scripts/sync-live-phone.mjs) and
// invented events, venues and people, so no test account, real event or real brand
// ever shows.
import type { StepId } from "@/components/live-phone/LivePhone";

/** Which step of the live phone a screen shows, and the part of it (0–1) it plays. */
export type LiveSpec = { step: StepId; from: number; to: number };
/** The same screen as a picture: public/screens/<still>-320, -640 and -960. */
export type StillScreen = { still: string; label: string };
export type SiteScreen = { live: LiveSpec; label: string } | StillScreen;

/**
 * The screens as pictures. They ask no other host for a font or a map tile, so
 * a rebuilt page uses these. Drawn from the live phone on a CI runner; draw them
 * again when the app's screens change.
 */
export const stills = {
  pulse: {
    still: "pulse",
    label: "Blend’n’s map of central Bengaluru, with the buildings where something is on lit up. The events are invented.",
  },
  checkIn: {
    still: "check-in",
    label: "Just checked in to Terrace Sessions: Live Jazz in Blend’n: “You’re in.” The event is invented.",
  },
  room: {
    still: "room",
    label: "An event room in Blend’n: people talking under nicknames, and one message held back by moderation. The people are invented.",
  },
  roster: {
    still: "roster",
    label: "The people in an event room, each under a nickname, with the interests you share. The people are invented.",
  },
  waved: {
    still: "waved",
    label: "Two people in Blend’n who both waved, and the button to say hi. The people are invented.",
  },
  chat: {
    still: "chat",
    label: "A private chat in Blend’n that has just opened between two people. The people are invented.",
  },
} as const satisfies Record<string, StillScreen>;

/** The screens playing live, for pages not rebuilt yet. */
export const screens = {
  room: {
    live: { step: "room", from: 0, to: 1 },
    label: "An event room in Blend’n: people talking under made-up names, and a message held back by moderation.",
  },
  roster: {
    live: { step: "match", from: 0, to: 0.2 },
    label: "Inside an event room: everyone here under a made-up name, with what you share. Never a face.",
  },
  bothSaidYes: {
    live: { step: "match", from: 0.5, to: 1 },
    label: "A Blend’n chat that has just opened: you both waved, and then both show who they are.",
  },
} as const satisfies Record<string, SiteScreen>;
