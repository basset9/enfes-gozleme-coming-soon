// Section text and photo slots. Photo files live in /public/images under these exact names.

export const HERO = {
  headline: "HAND-ROLLED GÖZLEME",
  line: "Family recipe, dough rolled by hand, cooked fresh on the sac at Adelaide's festivals, markets and your events.",
  leftPhoto: "hero-left.png",
  rightPhoto: "hero-right.png",
};

export const INTRO = {
  kicker: "food truck",
  heading: "TURKISH STREET FOOD MADE BY HAND",
  cards: [
    { title: "Fresh ingredients", image: "card-ingredients.jpg" },
    { title: "Rolled by hand", image: "card-hand-rolled.jpg" },
    { title: "We come to you", image: "card-we-come-to-you.jpg" },
  ],
};

export const STORY = {
  kicker: "the family",
  heading: "MERT AND THE ENFES STORY",
  paragraphs: ["[STORY TEXT PLACEHOLDER, PARAGRAPH 1]", "[STORY TEXT PLACEHOLDER, PARAGRAPH 2]"],
  video: "/video/story-video.mp4",
  poster: "story-poster.jpg",
};

export const MENU_SECTION = {
  kicker: "the menu",
  heading: "WHAT'S COOKING",
  intro: "Pick your filling, we roll it out and cook it while you watch.",
  /**
   * The menu's scroll scene. It opens on Mert's photo of gözleme with a lemon wedge, cut out
   * on a transparent background. On scroll the lemon is squeezed, juice drops fall, the pieces
   * break apart along natural edges, and the words appear. Made with scripts/cut-gozleme-plate.py from
   * 2020-10-22_gozleme-2020-08.jpeg. Positions are % of the photo; cx/cy is each piece's centre.
   * Empty `pieces` to use the drawn gözleme instead.
   */
  plate: {
    ratio: "960 / 1280",
    /** Shown one after another once the pieces have spread. `script` uses the hand-written font. */
    words: [
      { text: "Rolled by hand.", style: "display" },
      { text: "Made for sharing.", style: "display" },
      { text: "Afiyet olsun!", style: "script", note: "Turkish for “enjoy your meal”" },
    ] as { text: string; style: "display" | "script"; note?: string }[],
    /** The whole food area, under the pieces: fills the cracks at the start, then fades. */
    base: { src: "plate-base.webp", left: 1.04, top: 17.81, width: 98.96 },
    pieces: [
      { src: "plate-back-left.webp", left: 16.35, top: 17.73, width: 55.73, cx: 42.9, cy: 28.2 },
      { src: "plate-back-right.webp", left: 69.17, top: 18.05, width: 29.06, cx: 85.0, cy: 23.3 },
      { src: "plate-middle.webp", left: 2.19, top: 34.14, width: 62.19, cx: 34.9, cy: 44.1 },
      { src: "plate-under.webp", left: 1.56, top: 50.31, width: 56.88, cx: 30.7, cy: 56.9 },
      { src: "plate-front-left.webp", left: 0.94, top: 54.61, width: 61.77, cx: 35.9, cy: 72.4 },
      { src: "plate-right.webp", left: 51.25, top: 49.45, width: 46.56, cx: 71.6, cy: 60.4 },
      { src: "plate-front-right.webp", left: 53.96, top: 64.77, width: 44.48, cx: 76.6, cy: 79.2 },
      { src: "plate-lemon.webp", left: 52.81, top: 25.86, width: 46.46, cx: 77.1, cy: 37.3 },
    ] as { src: string; left: number; top: number; width: number; cx: number; cy: number }[],
  },
};

export const CATERING_SECTION = {
  kicker: "for groups",
  heading: "CATERING FOR EVERY CROWD",
  sacLabel: "GÖZLEME OF THE DAY",
  sacPhoto: "sac-final.png",
};

export const EVENTS_SECTION = {
  kicker: "find us",
  heading: "WHERE TO FIND US NEXT",
  text: "Our next public festivals and markets across South Australia. Private events are never shown.",
  cta: "Want Enfes at your event?",
};

export const GALLERY = Array.from({ length: 8 }, (_, i) => `gallery-${i + 1}.jpg`);
export const EVENT_PHOTOS = Array.from({ length: 10 }, (_, i) => `events-${i + 1}.jpg`);
export const INSTA_PHOTOS = Array.from({ length: 6 }, (_, i) => `insta-${i + 1}.jpg`);

export const QUOTE_SECTION = {
  heading: "Ready to book?",
  intro: "Tell us your date, place and guest numbers and we'll send you a quote.",
  sticker: "quick quote",
  photo: "sac-final.png",
};
