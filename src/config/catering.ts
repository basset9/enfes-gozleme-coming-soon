// Catering cards. No prices: quotes come from the owner app.

export const CATERING_SPLIT = {
  kicker: "catering",
  heading: "GÖZLEME FINGER FOOD FOR YOUR EVENT",
  text: "Mini gözleme platters and a live gözleme station for weddings, birthdays, offices and big crowds, 20 to 300+ guests.",
  button: "Get a catering quote",
  /** Photos for the carousel, from /public/images. */
  photos: [
    "catering-feast.jpg",
    "catering-griddle.jpg",
    "catering-spread.jpg",
    "catering-stall.jpg",
  ],
};

export const CATERING_CARDS = [
  {
    title: "Gözleme",
    text: "Mix and match Cheese & Spinach, Spiced Lamb, Chicken & Mushroom, Vegan, Triple Cheese, Turkish Sausage (Sucuk).",
    photos: [
      {
        slot: "card-gozleme-spinach.jpg",
        alt: "Cheese and spinach gözleme with a lemon wedge and chilli sauce",
      },
      {
        slot: "card-gozleme-lamb.jpg",
        alt: "Spiced lamb gözleme cut into pieces with a drizzle of sauce",
      },
      { slot: "card-gozleme-cheese.jpg", alt: "Cheese gözleme fresh off the grill" },
    ],
    label: "Hand-rolled. Made to share.",
    linkText: "Explore gözleme catering",
    path: "/catering/finger-food-adelaide" as const,
  },
  {
    title: "A.B. Kebab",
    text: "Chicken, or Lamb & Chicken Mix.",
    photos: [
      {
        slot: "card-ab-kebab.jpg",
        alt: "A.B. Kebab: hot chips loaded with kebab, yoghurt and sauces",
      },
      {
        slot: "card-ab-kebab-stall.jpg",
        alt: "A.B. Kebab held up in front of the Enfes Gözleme stall",
      },
    ] as { slot: string; alt: string }[],
    label: "A crowd favourite.",
    linkText: "Explore food truck hire",
    path: "/catering/food-truck-hire-adelaide" as const,
  },
];
