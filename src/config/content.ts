// Section text and photo slots. Photo files live in /public/images under these exact names.

export const HERO = {
  headline: "HAND-ROLLED GÖZLEME",
  // Test photos from Pexels (free to use): 39129967 (left) and 37206718 (right),
  // cut round onto a plate so they can turn as you scroll.
  leftPhoto: "hero-left.webp",
  rightPhoto: "hero-right.webp",
};

export const INTRO = {
  turkish: "Sevgiyle açılır, lezzetle paylaşılır",
  english: "Rolled with love, shared with flavour.",
};

export const STORY = {
  kicker: "the family",
  heading: "MERT AND THE ENFES STORY",
  paragraphs: [
    "Before the festival crowds, there was Mum’s kitchen. Mert’s love of cooking began watching his mother, then cooking alongside her and learning the family recipes that would become the heart of Enfes.",
    "An engineer and businessman with ventures around the world, Mert started Enfes Gözleme as a side hobby. Adelaide made it a festival favourite. The setting changed, but the family thread stayed.",
  ],
  video: "/video/story-video.mp4",
  poster: "story-poster.jpg",
};

export const MENU_SECTION = {
  kicker: "the menu",
  heading: "WHAT'S COOKING",
  intro: "Pick your filling, we roll it out and cook it while you watch.",
  /**
   * The menu's scroll scene: the gözleme gets eaten as you scroll. It opens on the full plate,
   * then each photo replaces the one before until one piece is
   * left and then an empty plate. No text, just the photos. The photos are
   * Zine's edits on a transparent background, made with scripts/prepare-plate-frames.py, and
   * play in this order.
   */
  plate: {
    ratio: "1100 / 1169",
    alt: "A plate of cheese and spinach gözleme with a lemon wedge, eaten piece by piece",
    frames: [
      { src: "plate-eat-1.webp" },
      { src: "plate-eat-2.webp" },
      { src: "plate-eat-3.webp" },
      { src: "plate-eat-4.webp" },
      { src: "plate-eat-5.webp" },
    ] as { src: string }[],
    /** Shown over the empty plate at the end. Leave empty for no words. */
    endLine: "Oops. That took 5 seconds.",
  },
};

export const CATERING_SECTION = {
  kicker: "for groups",
  heading: "CATERING FOR EVERY CROWD",
  sacHeading: { turkish: "Gelenekten gelen lezzet", english: "A taste of tradition" },
  /**
   * The pan scene's steps, played in order as you scroll, each shown round like the sac.
   * Free stock photos from Pexels (free for commercial use, no credit needed), as stand-ins
   * until Mert's own photos of the stall replace them:
   * 1 https://www.pexels.com/photo/dough-on-marble-surface-7235851/
   * 2 https://www.pexels.com/photo/traditional-turkish-bread-making-at-home-36113833/
   * 3 https://www.pexels.com/photo/stuffing-on-rolled-dough-16790629/
   * 4 https://www.pexels.com/photo/traditional-turkish-flatbread-baking-on-saj-36100511/
   * 5 https://www.pexels.com/photo/close-up-of-a-traditional-flatbread-14777154/
   */
  sacSteps: [
    { src: "sac-step-1.webp", alt: "A ball of dough on a floured surface" },
    { src: "sac-step-2.webp", alt: "Dough rolled out thin with a long rolling pin" },
    { src: "sac-step-3.webp", alt: "Cheese and spinach filling on the rolled dough" },
    { src: "sac-step-4.webp", alt: "Gözleme cooking on a sac over the fire" },
    { src: "sac-step-5.webp", alt: "A finished gözleme on the hot pan" },
  ],
};

export const EVENTS_SECTION = {
  kicker: "find us",
  heading: "WHERE TO FIND US NEXT",
  text: "Our next public festivals and markets across South Australia.",
  cta: "Want Enfes at your event?",
};

/** Email signup under the stops: one short email when the truck has a new public stop. */
export const FOLLOW_SECTION = {
  heading: "Never miss the truck",
  text: "Get a quick email when we're parked somewhere new. No spam, and you can unsubscribe any time.",
  button: "Keep me posted",
  done: "Almost there! Check your email and tap the link to confirm.",
  error: "We couldn't sign you up just now. Try again, or follow us on Instagram.",
};

export const GALLERY = Array.from({ length: 8 }, (_, i) => `gallery-${i + 1}.jpg`);
export const EVENT_PHOTOS = Array.from({ length: 10 }, (_, i) => `events-${i + 1}.jpg`);
export const INSTA_PHOTOS = Array.from({ length: 6 }, (_, i) => `insta-${i + 1}.jpg`);

export const QUOTE_SECTION = {
  heading: "Ready to book?",
  intro: "Tell us your date, place and guest numbers and we'll send you a quote.",
  sticker: "quick quote",
  photo: "quote-stall.jpg",
};
