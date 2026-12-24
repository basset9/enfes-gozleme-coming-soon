// Catering cards. No prices: quotes come from the owner app.

export const CATERING_SPLIT = {
  kicker: "catering",
  heading: "GÖZLEME FINGER FOOD FOR YOUR EVENT",
  text: "Mini gözleme platters and a live gözleme station for weddings, birthdays, offices and big crowds, 20 to 300+ guests.",
  button: "Get a catering quote",
  /** Photos for the carousel, from /public/images. */
  photos: ["gozleme-cheese.jpg", "griddle.jpg", "card-hand-rolled.jpg", "events-1.jpg"],
};

export const CATERING_CARDS = [
  {
    title: "Gözleme",
    text: "Mix and match Cheese & Spinach, Spiced Lamb, Chicken & Mushroom, Vegan, Triple Cheese, Turkish Sausage (Sucuk).",
    photos: [
      { slot: "gozleme-cheese.jpg", alt: "Gözleme ready to share at your event" },
      { slot: "sac-final.png", alt: "Golden gözleme stacked and ready to serve" },
      { slot: "card-hand-rolled.jpg", alt: "Enfes gözleme cooking on the grill" },
    ],
    label: "Hand-rolled. Made to share.",
    linkText: "Explore gözleme catering",
    path: "/catering/finger-food-adelaide" as const,
  },
  {
    title: "A.B. Kebab",
    text: "Chicken, or Lamb & Chicken Mix.",
    photos: [] as { slot: string; alt: string }[],
    label: "A crowd favourite.",
    linkText: "Explore food truck hire",
    path: "/catering/food-truck-hire-adelaide" as const,
  },
];

