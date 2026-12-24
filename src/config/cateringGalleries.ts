// Photo galleries for the catering landing pages. Real Enfes photos from Mert's
// "Enfes Fixed (Dec 2026)" set, picked to match each page's topic. None of these is used
// anywhere else on the site (one photo per place). Files: public/images/photos/lp-*.

import type { GalleryPhoto } from "@/components/enfes/Lightbox";
import type { CateringSlug } from "@/config/cateringPages";

const g = (page: string, alts: string[]): GalleryPhoto[] =>
  alts.map((alt, i) => ({ slot: `lp-${page}-${i + 1}.jpg`, alt }));

export const HUB_GALLERY = g("catering", [
  "Stacked spinach gözleme pieces with a lemon wedge",
  "Cheese gözleme pieces with a chilli drizzle",
  "Spinach gözleme pieces with chilli sauce on a white plate",
  "Grilled meat on fresh flatbread with chips",
  "A plate of grilled meat, chips, garlic sauce and chilli",
  "Baklava stacked high with crushed pistachio",
  "A long table of gözleme plates and sides at an Adelaide event",
  "Friends sharing gözleme at a festival table",
]);

export const LANDING_GALLERIES: Record<CateringSlug, GalleryPhoto[]> = {
  "finger-food-adelaide": g("finger-food", [
    "A hand holding a piece of golden cheese gözleme",
    "Spinach and cheese gözleme pieces with a lemon wedge",
    "A plate of spinach gözleme pieces ready to share",
    "Close-up of gözleme pieces stacked on a plate",
    "Gözleme cut into easy-to-hold triangles",
    "Gözleme pieces with a drizzle of chilli sauce",
    "A guest holding a piece of gözleme",
    "A couple sharing gözleme pieces at a party table",
  ]),
  "food-truck-hire-adelaide": g("food-truck", [
    "Crowds at the Enfes Gözleme stall at an Adelaide festival",
    "The Enfes Gözleme stall with its red Turkish street food sign",
    "Guests eating beside the Enfes Gözleme stall",
    "A plate of fresh gözleme served at the Enfes stall",
    "A.B. Kebab meat freshly cut over chips",
    "Sauce poured over grilled meat and chips",
    "A tall stack of baklava with pistachio",
    "Chilli sauce drizzled over spinach gözleme",
  ]),
  "weddings-adelaide": g("weddings", [
    "Gözleme platters ready for guests",
    "A gözleme feast laid out from above",
    "A plate of baklava with crushed pistachio",
    "Fresh lemon squeezed over gözleme",
    "A feast of gözleme plates on a picnic rug",
    "A shared spread of gözleme and sides on a Turkish rug",
    "A plate of spinach gözleme",
    "Friends passing gözleme across the table",
  ]),
  "corporate-events-adelaide": g("corporate", [
    "A team sharing gözleme at a long table",
    "A.B. Kebab with chips, ready to serve",
    "A group passing plates of gözleme around the table",
    "Guests enjoying gözleme at a shared table",
    "A table full of gözleme plates and drinks",
    "Gözleme pieces and loaded chips served for a group",
    "A.B. Kebab boxes with garlic and chilli sauce",
    "Colleagues eating gözleme together outdoors",
  ]),
  "northern-adelaide-barossa": g("barossa", [
    "A long outdoor table of gözleme plates",
    "A guest enjoying gözleme outdoors",
    "Gözleme, baklava and sides laid out on the lawn",
    "Spinach gözleme with chilli paste and lemon",
    "A plate of spinach gözleme from above",
    "Grilled meat with chips and sauces on a rug",
    "Cheese and spinach gözleme pieces on a rug",
    "A gözleme spread on a rug on the grass",
  ]),
};

export const GALLERY_HEADINGS: Record<CateringSlug | "hub", string> = {
  hub: "Our catering, in pictures",
  "finger-food-adelaide": "Finger food your guests will grab",
  "food-truck-hire-adelaide": "The Enfes stall at Adelaide events",
  "weddings-adelaide": "Food made for sharing",
  "corporate-events-adelaide": "Feeding teams and big crowds",
  "northern-adelaide-barossa": "Outdoor events, gözleme style",
};
