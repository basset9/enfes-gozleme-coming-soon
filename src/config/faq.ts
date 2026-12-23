// FAQ, based on the Gözleme FAQ page on enfes.com.au (/gozleme-faq/), reworded.
// Keep the facts as that page states them. The catering answer matches the booking form.

import { QUOTE_URL } from "@/config/site";

export type FaqItem = { q: string; a: string; link?: { href: string; label: string } };

export const FAQS: FaqItem[] = [
  {
    q: "What is gözleme?",
    a: "A traditional Turkish pastry, handmade and hand-rolled. We roll the fresh dough out thin, fill it, seal it and cook it on the grill right in front of you.",
  },
  {
    q: "Where does the name come from?",
    a: "Gözleme comes from the Turkish word közleme, “to cook on the embers”, which goes back to köz, meaning “ember”.",
  },
  {
    q: "How do you say gözleme?",
    a: "GURZ-leh-meh. G as in game, Ö like the “ur” in turn, Z as in zed, LE as in leg, ME as in meh. Put the stress on “göz” and you’re good to go. Got it right? You’ve earned honorary Turk status.",
  },
  {
    q: "Is there something for every diet?",
    a: "Yes. Whether you’re vegan, vegetarian or a meat lover, there’s a gözleme for you, and only the freshest ingredients go into every one.",
  },
  {
    q: "What do you serve with it?",
    a: "Our homemade garlic sauce, chilli sauce and a slice of lemon.",
  },
  {
    q: "Do you do catering?",
    a: "We do. Tell us your date and guest numbers, and we’ll send your quote within 24 hours.",
    link: { href: QUOTE_URL, label: "Get a quote" },
  },
];
