export const homeCopy = {
  hero: {
    headline: ["NOT JUST OFF-ROAD.", "A WAY OF LIFE."],
    support:
      "Keepers Adventures is a premium off-road community built on exploration, responsibility, and shared experience — desert, mountain, and everything beyond the paved road.",
    primaryCta: "Explore Adventures",
    secondaryCta: "Become a Keeper",
  },
  philosophy: {
    headline: "BEYOND THE ROAD. BEYOND THE ORDINARY.",
    body: [
      "Keepers is equality, freedom, responsibility, and community. We organize adventures with care, train with purpose, and move as a collective — not as a hierarchy of egos.",
      "From UAE and Oman beginnings, the platform connects exploration, navigation, education, safety, and partnership into one adventure ecosystem.",
    ],
  },
  adventures: {
    headline: "Upcoming Adventures",
    support:
      "Published drives from the Keepers platform. New trips appear here automatically when they go live.",
    empty:
      "No upcoming adventures are published yet. When a trip is published in the Keepers platform, it will appear here.",
    errorTitle: "Upcoming adventures temporarily unavailable",
    errorMessage:
      "We could not reach the Keepers API. Published adventures will appear here when the connection is restored.",
    viewAll: "View all upcoming",
    viewAdventure: "View Adventure",
    joinAdventure: "Join Adventure",
  },
  pastAdventures: {
    headline: "Past Adventures",
    support:
      "Completed and earlier published drives, shown so visitors can understand the Keepers experience, community, and terrain.",
    placeholderNotice:
      "These cards are temporary visual layouts. They are not official Keepers trip history. Replace them when completed-trip photography and details are supplied.",
    empty:
      "Completed adventures will appear here once trips are marked complete in the Keepers platform.",
    errorTitle: "Past adventures temporarily unavailable",
    errorMessage:
      "We could not load the adventure archive from the Keepers API.",
    viewAdventure: "View Adventure",
  },
  join: {
    eyebrow: "Join Adventure",
    title: "Continue in the Keepers App",
    body: "Registration, membership, and trip updates live in the Keepers Adventures app. This page keeps the selected adventure ID so you can open the correct trip.",
    openApp: "Open in Keepers App",
    appStore: "Download on the App Store",
    playStore: "Get it on Google Play",
    desktopBody:
      "Open the Keepers App on your phone, or download it from the store for your device. After you sign in or create an account, you can return to this adventure.",
    mobileOpening: "Opening the Keepers App…",
    mobileFallback:
      "If the app did not open, install it from your store, then return to this page and tap Open in Keepers App.",
    deferredUnavailable:
      "After installing the app, return to this page. The selected adventure stays linked here. Automatic restore of this trip after a fresh install is not available yet.",
    authNote:
      "If you need to sign in or sign up, the app will ask you first. After authentication, open this adventure again from the app or from this page.",
    tripIdLabel: "Adventure ID",
    pastTitle: "This adventure is no longer open to join",
    pastBody:
      "Joining is available for published upcoming trips. You can still view this adventure.",
    missingTitle: "Adventure unavailable",
    missingBody: "This adventure could not be found, or it is not published.",
    backToAdventures: "Back to adventures",
    viewAdventure: "View Adventure",
  },
  community: {
    headline: "MORE THAN A CONVOY. A COMMUNITY.",
    body: "Rangers and Pre-Rangers guide organized experiences. Members share the road, the campfire, and the discipline that keeps every convoy safe. Belonging here is earned through participation, respect, and readiness — not noise.",
  },
  experience: {
    headline: "EVERY JOURNEY IS AN EXPERIENCE.",
    items: [
      {
        title: "Organized adventures",
        text: "Published expeditions with clear difficulty, meeting points, and requirements — managed through the Keepers App.",
      },
      {
        title: "Adventure registration",
        text: "Approved members register, join waitlists, and receive trip updates inside the app.",
      },
      {
        title: "Routes & GPS",
        text: "Explorer routes, GPS recording, and offline adventure packs for remote terrain.",
      },
      {
        title: "Convoy coordination",
        text: "Live convoy tools help Rangers keep the group aligned when conditions change.",
      },
      {
        title: "Scouting",
        text: "Routes are scouted, reviewed, and refined before members commit to the trail.",
      },
      {
        title: "Recovery support",
        text: "Recovery Assist supports community help for non-emergency vehicle situations — never a substitute for emergency services.",
      },
      {
        title: "Progression",
        text: "Driving levels and Ranger pathways reward capability, safety, and contribution.",
      },
    ],
  },
  academy: {
    headline: "LEARN THE TERRAIN. MASTER THE ADVENTURE.",
    body: "Keepers Academy delivers structured training — vehicle fundamentals, terrain skills, recovery awareness, convoy procedures, and more — so capability grows with every mile.",
    empty:
      "Published Academy manuals will appear here when available. Full lessons and certificates live in the Keepers App for members.",
  },
  garage: {
    headline: "BUILT FOR THE UNEXPLORED.",
    body: "Vehicles are part of the identity. Members maintain digital garage profiles for their builds — the machines that carry the convoy into unexplored ground.",
  },
  sponsors: {
    headline: "TOGETHER, WE GO FURTHER.",
    empty:
      "Official partners will appear here once approved in the Keepers platform.",
  },
  final: {
    headline: "YOUR NEXT ADVENTURE STARTS HERE.",
    body: "Join the collective. Explore published adventures. Download the Keepers App when it reaches your store.",
  },
} as const;

export const aboutCopy = {
  mission:
    "Evolve Keepers into an intelligent adventure platform connecting exploration, navigation, community, education, safety, technology, and commercial partnerships.",
  philosophy:
    "Equality, freedom, responsibility, and community — without unnecessary social hierarchies or competition between members.",
  closing: "Explore. Connect. Learn. Live.",
  region: "Designed to scale internationally, beginning with the UAE and Oman.",
} as const;
