// Real Blend'n screens: iOS captures from the test-build drives
// (~/blendn-redesign-drive rc7 and rc9), resized to 640 px. Event names,
// pseudonyms and counts are test data, which the page says wherever they show.
export const screens = {
  pulse: {
    src: "/screens/pulse.jpg",
    alt: "Blend'n's Pulse: a map of Bengaluru above featured events, including Bengaluru Design Festival 2026.",
  },
  places: {
    src: "/screens/places.jpg",
    alt: "Blend'n's Places tab: venues lit up on a 3D map of Bengaluru, with places open tonight listed below.",
  },
  scene: {
    src: "/screens/scene.jpg",
    alt: "An event page in Blend'n for Rooftop Sundowner: House & Disco, with the room open and a You're going button.",
  },
  tonight: {
    src: "/screens/tonight.jpg",
    alt: "Blend'n's Tonight sheet: the event you're at, with a Hold to blend in button that checks you in.",
  },
  room: {
    src: "/screens/room.jpg",
    alt: "An event room in Blend'n: people chatting under pseudonyms like Cosmic Panda and Quiet Otter.",
  },
  roster: {
    src: "/screens/roster.jpg",
    alt: "Inside an event room: the number of people here now, a note that you're anonymous, and Meet next cards showing only pseudonyms.",
  },
  bothSaidYes: {
    src: "/screens/both-said-yes.jpg",
    alt: "A Blend'n conversation that has just opened: You both said yes, with a Say hi button.",
  },
} as const;
