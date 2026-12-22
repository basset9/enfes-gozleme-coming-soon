// Placeholders: replace with real Google reviews (first name and quote).

export type Review = { name: string; quote: string; stars: number };

export const REVIEWS: Review[] = [
  { name: "[NAME]", quote: "[REVIEW TEXT 1]", stars: 5 },
  { name: "[NAME]", quote: "[REVIEW TEXT 2]", stars: 5 },
  { name: "[NAME]", quote: "[REVIEW TEXT 3]", stars: 5 },
  { name: "[NAME]", quote: "[REVIEW TEXT 4]", stars: 5 },
  { name: "[NAME]", quote: "[REVIEW TEXT 5]", stars: 5 },
  { name: "[NAME]", quote: "[REVIEW TEXT 6]", stars: 5 },
];

/** Photos mixed into the reviews grid, from /public/images. */
export const REVIEW_PHOTOS = ["gallery-1.jpg", "gallery-2.jpg", "gallery-3.jpg"];
