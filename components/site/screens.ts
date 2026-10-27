// Blend'n's screens, live: the app rebuilt in components/live-phone, with its
// own tokens, words and motion (synced from the app's source by
// scripts/sync-live-phone.mjs) and invented events, venues and people, so no
// test account, real event or real brand ever shows.
import type { StepId } from "@/components/live-phone/LivePhone";

/** Which step of the live phone a screen shows, and the part of it (0–1) it plays. */
export type LiveSpec = { step: StepId; from: number; to: number };
export type SiteScreen = { live: LiveSpec; label: string };

export const screens = {
  pulse: {
    live: { step: "find", from: 0, to: 1 },
    label: "Blend'n's Pulse: a live 3D map of central Bengaluru, the buildings where something is on lit up, and the event card for one of them.",
  },
  room: {
    live: { step: "room", from: 0, to: 1 },
    label: "An event room in Blend'n: people talking under made-up names, and a message held back by moderation.",
  },
  roster: {
    live: { step: "match", from: 0, to: 0.2 },
    label: "Inside an event room: everyone here under a made-up name, with what you share, their photos blurred.",
  },
  bothSaidYes: {
    live: { step: "match", from: 0.5, to: 1 },
    label: "A Blend'n chat that has just opened: You both said yes, and then both photos go sharp.",
  },
} as const satisfies Record<string, SiteScreen>;
