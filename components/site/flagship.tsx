import { ArrowUpRight } from "lucide-react";
import { BLENDN_URL } from "@/lib/site";
import { stills } from "./screens";
import { Panes, type Pane } from "./windows";

const STEPS: [Pane, Pane, Pane] = [
  {
    screen: stills.checkIn,
    crop: "bottom",
    title: "Check in. You get a nickname.",
    body: (
      <>
        Check in at the event and its room opens to you. The room knows you as <strong className="text-strong">Cosmic Panda</strong> until you choose to
        show more.
      </>
    ),
  },
  {
    screen: stills.roster,
    crop: "top",
    title: "See what you have in common.",
    body: "“Both into jazz.” People in the room see the interests you share. Your name stays off the card until you choose to show it.",
  },
  {
    screen: stills.waved,
    crop: "middle",
    title: "You both wave, then talk.",
    body: "When a wave comes back, a private chat opens for the two of you. You keep your nicknames until you both tap Swap names.",
  },
];

/** Blend’n, the flagship: the three steps of a night, each a window with the app’s screen in it. */
export function Flagship() {
  return (
    <section id="blendn" className="bg-night pt-section text-night-text">
      <div className="wrap">
        <h2 className="text-balance text-h2">Talk to the room you walked&nbsp;into.</h2>
        <p className="mt-6 max-w-[38rem] text-lede text-quiet">
          Blend’n is our app. It shows you what’s on in your city, and who else is at the event once you check in. Walking up to a stranger is the hard
          part, so you can wave first.
        </p>
      </div>
      <div className="mt-18">
        <Panes panes={STEPS} />
      </div>
      <div className="wrap">
        <p className="text-small text-quiet">A preview of the app. The events and people are invented.</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <p className="text-small text-quiet">In beta on iPhone, Bengaluru first. Android is coming.</p>
          <a href={BLENDN_URL} className="btn btn-ember">
            Get Blend’n at blendn.app <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

const RULES = [
  "You check in at the event to get into its room.",
  "The room sees a nickname, until you choose to show more.",
  "A private chat opens only when both people want it.",
  "The people you rate never see your rating.",
  "You have to be 18 or over. We ask for your date of birth and refuse anyone younger.",
];

const FEATURES = [
  {
    title: "Crews",
    status: "In the app",
    body: "Go out as a crew of friends. When your crew and another wave at each other at the same event, a Mix opens: one room for both, for the night.",
  },
  {
    title: "Go Live",
    status: "In the app",
    body: "No event on? Go Live at a venue for 20, 45 or 60 minutes and see who else has. Nobody is visible who hasn’t chosen to be.",
  },
  {
    title: "Regulars",
    status: "Coming",
    body: "A way for venues to thank the people who keep coming back. It isn’t switched on anywhere yet.",
  },
];

export function RulesBand() {
  return (
    <section className="bg-night py-section text-night-text">
      <div className="wrap">
        <div className="two-cols">
          <h2 className="text-balance text-h2">Every room runs on the same five rules.</h2>
          <ol role="list" className="border-b border-rule">
            {RULES.map((rule) => (
              <li key={rule} className="border-t border-rule py-4 text-xl leading-snug font-bold">
                {rule}
              </li>
            ))}
          </ol>
        </div>
        {/* Not one of the five rules: a heading of their own, named as in the menu. */}
        <h2 className="sr-only">Blend’n</h2>
        <ul role="list" className="mt-18 grid gap-x-12 gap-y-8 md:grid-cols-3">
          {FEATURES.map(({ title, status, body }) => (
            <li key={title}>
              <h3 className="text-h3">{title}</h3>
              <p className="mt-2 text-small font-bold text-ember-lit">{status}</p>
              <p className="mt-2 text-quiet">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
