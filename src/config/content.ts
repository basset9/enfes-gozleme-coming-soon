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
   * The menu's scroll scene. It opens on the whole plate of gözleme with a lemon wedge, on a
   * transparent background. On scroll juice drops fly from the lemon, the pieces are pulled
   * apart with the cheese stretching, and the words appear. The frames are Zine's edited
   * photos, made with scripts/prepare-plate-frames.py, and play in this order.
   */
  plate: {
    ratio: "1100 / 1169",
    frames: [
      "plate-frame-1.webp",
      "plate-frame-2.webp",
      "plate-frame-3.webp",
      "plate-frame-4.webp",
    ],
    alt: "Cheese and spinach gözleme pulled apart, with the cheese stretching, and a lemon wedge",
    /** Where the juice bursts from, in % of the frame. */
    lemon: { x: 78, y: 89 },
    /** Shown one after another once the pieces are apart. `script` uses the hand-written font. */
    words: [
      { text: "Rolled by hand.", style: "display" },
      { text: "Made for sharing.", style: "display" },
      { text: "Afiyet olsun!", style: "script", note: "Turkish for “enjoy your meal”" },
    ] as { text: string; style: "display" | "script"; note?: string }[],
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
