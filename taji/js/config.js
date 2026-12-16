/* =====================================================================
   THE TAJI DECK  —  the ONE file to edit.
   - youtubeId : the part after "v=" in a YouTube link (leave "" for the placeholder screen)
   - drops     : release date, YYYY-MM-DD. The card unlocks on that day (visitor's local time).
   - codes     : the words hidden in the videos. Case, spaces and punctuation are ignored.
   - links     : Fiverr / Upwork profile URLs for the "Work with us" page.
   Test tricks:  index.html?preview=all   (every card released)
                 index.html?today=2027-01-20   (pretend it's that date)
                 index.html?open=killer   (open a card's viewer straight away)
   ===================================================================== */
window.TAJI_DECK = {
  previewAll: false,

  /* still: a frame from the video, printed on the card and used in the hero.
     focus: which part of the frame stays in the tall card crop ("x% y%"). */
  cards: [
    { id: "deal",    number: "0",   name: "THE DEAL",           song: "Channel Trailer",
      line: "Welcome to the world.",     ink: "#2a2117", still: "img/colosseum.jpg", focus: "45% 50%",
      youtubeId: "jvJE4rMclng", drops: "2026-12-15" },

    { id: "fortune", number: "I",   name: "THE FORTUNE",        song: "Million Dollar Baby",
      line: "Every coin comes back.",    ink: "#5a3d0c", still: "img/fortune.jpg", focus: "55% 50%",
      youtubeId: "0KP8Ntlyvww", drops: "2026-12-17" },

    { id: "code",    number: "II",  name: "THE CODE",           song: "Get Ya Self a Gun",
      line: "Six rules. Six rounds.",    ink: "#1e2836", still: "img/code.jpg", focus: "60% 30%",
      youtubeId: "zbQSlMvFK8Q", drops: "2027-01-16" },

    { id: "face",    number: "III", name: "THE FACE",           song: "Face ID",
      line: "Not recognised.",           ink: "#1d2b3d", still: "img/face.jpg", focus: "26% 30%",
      youtubeId: "xF2NvPwoO-s", drops: "2027-01-30" },

    { id: "flame",   number: "IV",  name: "THE FLAME",          song: "Gaslight",
      line: "Turn the lamp down.",       ink: "#6e3510", still: "img/flame.jpg", focus: "70% 40%",
      youtubeId: "ML75SJj6rIY", drops: "2027-02-13" },

    { id: "lover",   number: "V",   name: "THE LOVER, NO LOVE", song: "I Love With No Love",
      line: "All neon, no heat.",        ink: "#5b1034", still: "img/lover.jpg", focus: "50% 55%",
      youtubeId: "UgRmW1uetmM", drops: "2027-02-27" },

    { id: "mirror",  number: "VI",  name: "THE MIRROR",         song: "Narcissist",
      line: "It looks back.",            ink: "#1c1a1f", still: "img/mirror.jpg", focus: "52% 55%",
      youtubeId: "E0okilGekzU", drops: "2027-03-13" }
  ],

  /* Order of the stills in the full-screen opening reel (card ids). */
  heroOrder: ["deal", "fortune", "flame", "lover", "code", "face", "mirror"],

  /* Extra cards that only a code can unlock. Empty until real codes are placed in the videos. */
  hidden: [],
  codes: [],

  /* "Work with us" pricing. Prices are plain numbers in US dollars.
     Add-on prices left as null show "price on request" (owner to set). */
  pricing: {
    regular: 1000,
    launch: {
      price: 800,
      spotsTotal: 10,
      spotsLeft: 10      /* lower this by 1 per launch-price client; at 0 the offer disappears */
    },
    turnaround: "",      /* e.g. "about 2 weeks" — empty shows "set per project" */
    addons: [
      { name: "Extra lip-sync shot", unit: "per shot",   price: null },
      { name: "Extra revision round", unit: "per round", price: null },
      { name: "4K upscale", unit: "",                    price: null },
      { name: "Mixed and mastered audio (louder, punchier)", unit: "", price: null },
      { name: "Custom animated title sequence", unit: "", price: null },
      { name: "Vertical teaser pack (TikTok / Reels / Shorts)", unit: "", price: null },
      { name: "Rush delivery", unit: "",                 price: null }
    ]
  },

  links: {
    fiverr: "https://www.fiverr.com/tajisobroke",
    upwork: "",
    youtubeChannel: "https://www.youtube.com/@TAJI-001"   /* optional: your channel URL, shown in the footer when set */
  }
};
