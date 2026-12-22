// Approved menu text, word for word. No prices on this website, on purpose.

export type DietBadge = "V" | "VG";

export type MenuItem = {
  name: string;
  description?: string;
  badges?: DietBadge[];
};

export type MenuTab = {
  id: string;
  number: string;
  title: string;
  theme: "dark" | "coral" | "cream";
  items: MenuItem[];
};

export const MENU_INTRO =
  "Hand-rolled, filled and cooked fresh on the grill in front of you. 100% halal.";

export const MENU_KEY = "V = vegetarian · VG = vegan · All meat halal";

export const MENU: MenuTab[] = [
  {
    id: "gozleme",
    number: "01",
    title: "Gözleme",
    theme: "dark",
    items: [
      {
        name: "Triple Cheese",
        description:
          "our signature blend of Australian feta, melting mozzarella and tasty cheddar, perfectly melted",
        badges: ["V"],
      },
      {
        name: "Cheese & Spinach",
        description:
          "tender baby spinach folded through our golden signature cheese mix, the classic",
        badges: ["V"],
      },
      {
        name: "Mushroom & Cheese",
        description: "sautéed mushrooms and our melted signature cheese mix",
        badges: ["V"],
      },
      {
        name: "Chicken & Mushroom",
        description:
          "juicy seasoned chicken, sautéed mushrooms, fresh herbs and our melted signature cheese mix",
      },
      {
        name: "Sucuk",
        description:
          "spicy Turkish beef sausage, sizzled on the grill with our melted signature cheese mix",
      },
      {
        name: "Spiced Lamb",
        description:
          "slow-spiced lamb mince, baby spinach with our melted signature cheese mix, finished with a squeeze of lemon and chilli flakes (seasonal changes may occur with veggies)",
      },
      {
        name: "Vegan",
        description:
          "baby spinach, white mushrooms and creamy dairy-free cheese, fully plant-based",
        badges: ["VG"],
      },
      {
        name: "Nutella",
        description: "warm, gooey Nutella in crisp golden pastry, a crowd favourite",
        badges: ["V"],
      },
    ],
  },
  {
    id: "ab-kebab",
    number: "02",
    title: "Ab Kebab",
    theme: "coral",
    items: [{ name: "Chicken" }, { name: "Lamb & Chicken Mix" }],
  },
  {
    id: "sweets",
    number: "03",
    title: "Sweets",
    theme: "cream",
    items: [{ name: "Walnut Baklava" }, { name: "Pistachio Baklava" }],
  },
  {
    id: "drinks",
    number: "04",
    title: "Drinks",
    theme: "dark",
    items: [
      { name: "Homemade Turkish-style Lemonade" },
      { name: "Ayran", description: "chilled salted yoghurt drink" },
    ],
  },
];
