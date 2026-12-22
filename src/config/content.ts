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
   * Cut-out photo pieces for the scroll scene, from Mert's 2020 photo of cheese and spinach
   * gözleme on a plate. Positions are % of the group, so the pieces start together as they
   * sat on the plate, then slide apart by `apart`. Empty the list to use the drawing instead.
   */
  splitPieces: [
    {
      src: "gozleme-piece-1.webp",
      left: 0,
      top: 13.9,
      width: 59.2,
      apart: { xPercent: -32, yPercent: -48, rotate: -9 },
    },
    {
      src: "gozleme-piece-2.webp",
      left: 0,
      top: 43.3,
      width: 65.3,
      apart: { xPercent: -18, yPercent: 58, rotate: 7 },
    },
    {
      src: "gozleme-piece-3.webp",
      left: 53,
      top: 0,
      width: 47,
      apart: { xPercent: 48, yPercent: -6, rotate: 11 },
    },
  ] as {
    src: string;
    left: number;
    top: number;
    width: number;
    apart: { xPercent: number; yPercent: number; rotate: number };
  }[],
  /** Width:height of the group of photo pieces. */
  splitPiecesRatio: "1020 / 575",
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
