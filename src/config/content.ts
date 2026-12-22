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
   * The menu's scroll scene: the gözleme gets eaten as you scroll. It opens on the full plate,
   * juice drops fly from the lemon, then each photo replaces the one before until one piece is
   * left and then an empty plate. The lines change along the way. The photos are
   * Zine's edits on a transparent background, made with scripts/prepare-plate-frames.py, and
   * play in this order.
   */
  plate: {
    ratio: "1100 / 1169",
    alt: "A plate of cheese and spinach gözleme with a lemon wedge, eaten piece by piece",
    /** Where the juice bursts from, in % of the photo. */
    lemon: { x: 78, y: 89 },
    /**
     * `line` is the words that come in with that photo. A photo with no `line` keeps the line
     * before it on screen.
     */
    frames: [
      { src: "plate-eat-1.webp", line: "Bring a plate." },
      { src: "plate-eat-2.webp", line: "Grab a piece." },
      { src: "plate-eat-3.webp" },
      { src: "plate-eat-4.webp", line: "Oi, that one's mine." },
      { src: "plate-eat-5.webp", line: "Told ya. Enfes." },
    ] as { src: string; line?: string }[],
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
