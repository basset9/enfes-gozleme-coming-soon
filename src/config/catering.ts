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
    image: "gozleme-cheese.jpg",
  },
  {
    title: "A.B. Kebab",
    text: "Chicken, or Lamb & Chicken Mix.",
    image: "griddle.jpg",
  },
];

export const CATERING_POINTS = [
  { icon: "truck", label: "Fully self-contained" },
  { icon: "shield", label: "$20M public liability" },
  { icon: "leaf", label: "Halal & dietary friendly" },
  { icon: "flame", label: "Cooked fresh, on site" },
] as const;
