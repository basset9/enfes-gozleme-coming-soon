// Catering landing pages (SEO). One page per search intent, each with one primary keyword.
// Plan and keyword data: /mnt/project-files/enfes-seo/landing-page-map.md (Dec 23, 2026).
// Facts used here come from the rest of the site (catering.ts, menu.ts, pastEvents.ts, site.ts).
// No prices, on purpose: quotes come from the owner app.
// Items marked "Mert to confirm" are wording he still needs to check before launch.

export type CateringSlug =
  | "finger-food-adelaide"
  | "food-truck-hire-adelaide"
  | "weddings-adelaide"
  | "corporate-events-adelaide"
  | "northern-adelaide-barossa";

export type LandingSection = { heading: string; paragraphs: string[]; bullets?: string[] };
export type LandingFaq = { q: string; a: string };

export type CateringPage = {
  /** URL path, without the domain. */
  path: string;
  /** Short name used in links between pages and in breadcrumbs. */
  navLabel: string;
  /** Shown on the hub's cards. */
  cardText: string;
  title: string;
  description: string;
  kicker: string;
  h1: string;
  lead: string;
  photo: { slot: string; alt: string };
  /** schema.org Service.serviceType */
  serviceType: string;
  areaServed: string[];
  sections: LandingSection[];
  faqs: LandingFaq[];
  /** Other catering pages to link to, by slug. */
  related: CateringSlug[];
};

const GUESTS = "20 to 300+ guests";

/** Answers shared by every page. Kept short so each page's own questions come first. */
const SHARED_FAQS: LandingFaq[] = [
  {
    q: "Is your food halal?",
    a: "Yes. All our meat is halal, and we have vegetarian and vegan gözleme too.",
  },
  {
    q: "How many guests can you cater for?",
    a: `We cater for ${GUESTS}.`,
  },
  {
    q: "How much does it cost?",
    a: "Every event is different, so we quote each one. Tell us your date, venue and guest numbers in the quote form and we’ll send you a price.",
  },
];

const ADELAIDE = ["Adelaide", "South Australia"];

export const CATERING_HUB: Omit<CateringPage, "related" | "cardText" | "navLabel"> & {
  navLabel: string;
} = {
  path: "/catering",
  navLabel: "Catering",
  title: "Catering Adelaide | Gözleme Food Truck Catering | Enfes",
  description:
    "Halal gözleme catering for parties, weddings, staff days and festivals across Adelaide, cooked fresh on site. 20 to 300+ guests. Get a quote.",
  kicker: "catering",
  h1: "Catering in Adelaide, cooked fresh on site",
  lead: `Hand-rolled Turkish gözleme, filled and cooked on the sac in front of your guests. Mini gözleme platters or a live gözleme station, for ${GUESTS}.`,
  photo: {
    slot: "landing-catering.jpg",
    alt: "A table of Enfes gözleme platters shared by a group of guests",
  },
  serviceType: "Catering",
  areaServed: ADELAIDE,
  sections: [
    {
      heading: "How it works",
      paragraphs: [],
      bullets: [
        "Tell us your date, venue and guest numbers in the quote form.",
        "We send you a quote with the menu for your event.",
        "On the day we roll, fill and cook every gözleme fresh, right in front of your guests.",
      ],
    },
    {
      heading: "What we bring",
      paragraphs: [
        "Gözleme is a traditional Turkish pastry. We roll the fresh dough out thin by hand, fill it, seal it and cook it on the sac, a domed Turkish griddle. It comes with our homemade garlic sauce, chilli sauce and a slice of lemon.",
        "Choose mini gözleme platters that guests can eat while they mingle, or a live gözleme station that becomes part of the event. The recipe is Mert’s family’s, and it has fed the queues at Gluttony, the Lucky Dumpling Market and the Royal Adelaide Show.",
      ],
    },
  ],
  faqs: [
    {
      q: "What kind of catering do you do?",
      a: "Mini gözleme platters and a live gözleme station, for birthdays, home parties, weddings, offices, councils and festivals.",
    },
    ...SHARED_FAQS,
  ],
};

export const CATERING_PAGES: Record<CateringSlug, CateringPage> = {
  "finger-food-adelaide": {
    path: "/catering/finger-food-adelaide",
    navLabel: "Finger food & parties",
    cardText: "Mini gözleme platters for birthdays, home parties and get-togethers.",
    title: "Finger Food Catering Adelaide | Halal Party Food | Enfes",
    description:
      "Mini gözleme platters and Turkish finger food for birthdays, home parties and events across Adelaide. 100% halal, with vegetarian and vegan options.",
    kicker: "finger food",
    h1: "Finger food catering in Adelaide",
    lead: "Mini gözleme platters for birthdays, home parties, engagements and get-togethers. Hand-rolled, cooked fresh and easy to eat while your guests mingle.",
    photo: {
      slot: "landing-finger-food.jpg",
      alt: "Cheese and spinach gözleme cut into pieces, ready to share",
    },
    serviceType: "Finger food catering",
    areaServed: ADELAIDE,
    sections: [
      {
        heading: "Party food people actually remember",
        paragraphs: [
          "Most party platters look the same. Ours are hot, golden gözleme, rolled by hand and filled with our signature cheese mix, spinach, spiced lamb or chicken. Made for sharing, and hard to stop at one.",
          `We cater for ${GUESTS}, so it works for a backyard birthday as well as a big family celebration.`,
        ],
      },
      {
        heading: "Fillings for every guest",
        paragraphs: [
          "Mix and match, so the meat lovers, the vegetarians and the vegans are all looked after.",
        ],
        bullets: [
          "Triple Cheese (vegetarian)",
          "Cheese & Spinach (vegetarian)",
          "Mushroom & Cheese (vegetarian)",
          "Vegan gözleme",
          "Chicken & Mushroom",
          "Spiced Lamb",
          "Sucuk, spicy Turkish beef sausage",
        ],
      },
      {
        heading: "Parties we cater",
        paragraphs: [
          "Birthdays and milestone parties, engagements, christenings, home and backyard parties, school events and family gatherings. Tell us where your party is and how many people are coming, and we’ll tell you what works best.",
        ],
      },
      {
        heading: "Finger food ideas that work",
        paragraphs: [
          "Good party finger food is easy to hold, tastes good warm or at room temperature and suits different diets. Gözleme ticks all three: one piece in one hand, a drink in the other, with vegetarian, vegan and halal options in the same platter.",
        ],
      },
    ],
    faqs: [
      {
        q: "What finger food do you serve?",
        a: "Mini gözleme platters with your choice of fillings, served with our homemade garlic sauce, chilli sauce and lemon.",
      },
      {
        q: "Do you cater home and backyard parties?",
        a: "Yes. Tell us your address and guest numbers in the quote form and we’ll let you know what works at your place.",
      },
      ...SHARED_FAQS,
    ],
    related: ["food-truck-hire-adelaide", "weddings-adelaide"],
  },

  "food-truck-hire-adelaide": {
    path: "/catering/food-truck-hire-adelaide",
    navLabel: "Food truck hire",
    cardText: "A live gözleme station at your party, school fair or festival.",
    title: "Food Truck Hire Adelaide | Gözleme Food Truck | Enfes",
    description:
      "Hire Enfes, Adelaide’s gözleme food truck, for private parties, weddings, school fairs and corporate events. Halal and cooked to order. Get a quote.",
    kicker: "food truck hire",
    h1: "Hire a gözleme food truck in Adelaide",
    lead: "The same gözleme that draws queues at Gluttony and the Royal Adelaide Show, cooked live at your event. Hand-rolled, cooked to order and 100% halal.",
    photo: {
      slot: "landing-food-truck.jpg",
      alt: "Guests queueing at the Enfes Gözleme stall at a festival",
    },
    serviceType: "Food truck hire",
    areaServed: ADELAIDE,
    sections: [
      {
        heading: "Festival-tested",
        paragraphs: [
          "We’ve cooked at Gluttony every year from 2020 to 2025, the Lucky Dumpling Market from 2019 to 2024, the Royal Adelaide Show, Groovin’ the Moo, Spin-Off, Harvest Rock and Adelaide Strikers games. Big crowds and long queues are our normal.",
        ],
      },
      {
        heading: "A live gözleme station",
        paragraphs: [
          "Your guests watch the dough rolled out by hand, filled and cooked on the sac. It’s food and entertainment in one, and everything is cooked to order, so nothing sits around getting cold.",
        ],
      },
      {
        heading: "Events we come to",
        paragraphs: [],
        bullets: [
          "Private parties and milestone birthdays",
          "Weddings and engagements",
          "School fairs and community events",
          "Corporate and staff events",
          "Council events and festivals",
        ],
      },
      {
        heading: "On the menu",
        paragraphs: [
          "Gözleme in Triple Cheese, Cheese & Spinach, Mushroom & Cheese, Chicken & Mushroom, Spiced Lamb, Sucuk and a vegan option, plus our A.B. Kebab in chicken or a lamb and chicken mix. Every serve comes with homemade garlic sauce, chilli sauce and lemon.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I hire you for a private event?",
        a: "Yes. Private parties, weddings, school fairs and corporate events. Tell us your date, venue and guest numbers in the quote form.",
      },
      {
        q: "What do you serve from the truck?",
        a: "Hand-rolled gözleme with a choice of fillings, including vegetarian and vegan, and our A.B. Kebab.",
      },
      ...SHARED_FAQS,
    ],
    related: ["finger-food-adelaide", "corporate-events-adelaide", "northern-adelaide-barossa"],
  },

  "weddings-adelaide": {
    path: "/catering/weddings-adelaide",
    navLabel: "Weddings",
    cardText: "A gözleme food truck for weddings and engagements.",
    title: "Wedding Food Truck & Catering Adelaide | Enfes Gözleme",
    description:
      "A gözleme food truck for your wedding or engagement. Halal, vegetarian-friendly and cooked fresh in front of your guests across Adelaide.",
    kicker: "weddings",
    h1: "Wedding catering with a gözleme food truck",
    lead: "Something your guests will talk about: hand-rolled Turkish gözleme, cooked fresh at your wedding. Halal, with vegetarian and vegan options for every guest.",
    photo: {
      slot: "landing-weddings.jpg",
      alt: "Four plates of Enfes gözleme and A.B. Kebab on a Turkish rug",
    },
    serviceType: "Wedding catering",
    areaServed: ADELAIDE,
    sections: [
      {
        heading: "Ways to have us at your wedding",
        paragraphs: [],
        bullets: [
          "A live gözleme station as the main meal",
          "Mini gözleme platters, cocktail style, while guests mingle",
          "A later-in-the-night snack to keep the dance floor going",
        ],
      },
      {
        heading: "Every guest looked after",
        paragraphs: [
          "All our meat is halal, which makes us an easy choice for multicultural weddings and families. Vegetarian and vegan gözleme sit on the same menu, so nobody is left with a side salad.",
        ],
      },
      {
        heading: "Engagements and celebrations",
        paragraphs: [
          `Not just the big day. We cater engagement parties and family celebrations too, for ${GUESTS}.`,
        ],
      },
    ],
    faqs: [
      {
        q: "Can you cater our wedding?",
        a: "Yes. Tell us your date, venue and guest numbers in the quote form and we’ll send you a quote.",
      },
      {
        q: "Do you have options for guests who don’t eat meat?",
        a: "Yes. Triple Cheese, Cheese & Spinach and Mushroom & Cheese are vegetarian, and we have a vegan gözleme too.",
      },
      ...SHARED_FAQS,
    ],
    related: ["food-truck-hire-adelaide", "finger-food-adelaide", "northern-adelaide-barossa"],
  },

  "corporate-events-adelaide": {
    path: "/catering/corporate-events-adelaide",
    navLabel: "Corporate events",
    cardText: "Staff days, end-of-year parties, launches and council events.",
    title: "Corporate Catering Adelaide | Food Truck Staff Events | Enfes",
    description:
      "Feed your team fresh, halal gözleme at staff days, Christmas parties, launches and site events. On-site food truck catering across Adelaide.",
    kicker: "corporate",
    h1: "Corporate event catering in Adelaide",
    lead: "Hot food cooked on site for staff days, end-of-year parties, launches and community events. Trusted by the City of Adelaide, City of Onkaparinga, Royal Adelaide Hospital and SA Pathology.",
    photo: {
      slot: "landing-corporate.jpg",
      alt: "Guests eating at tables in front of the Enfes Gözleme stall",
    },
    serviceType: "Corporate catering",
    areaServed: ADELAIDE,
    sections: [
      {
        heading: "Who we’ve catered for",
        paragraphs: [
          "We’ve catered for the City of Adelaide, the City of Onkaparinga Council, the Royal Adelaide Hospital and SA Pathology, and we cook at Adelaide Strikers and SACA events.",
        ],
      },
      {
        heading: "Events we cater",
        paragraphs: [],
        bullets: [
          "Staff days and team lunches",
          "End-of-year and Christmas parties",
          "Product launches and open days",
          "Council and community events",
          "Hospital, campus and site events",
        ],
      },
      {
        heading: "Easy for mixed teams",
        paragraphs: [
          "All our meat is halal and we have vegetarian and vegan gözleme, so one menu covers most dietary needs in a mixed workplace. Everything is cooked to order, so food stays hot from the first serve to the last.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you cater corporate and council events?",
        a: "Yes. We’ve catered for the City of Adelaide, City of Onkaparinga, Royal Adelaide Hospital and SA Pathology.",
      },
      {
        q: "Can you handle a big team?",
        a: `Yes. We cater for ${GUESTS}, and we’re used to festival-sized queues.`,
      },
      ...SHARED_FAQS,
    ],
    related: ["food-truck-hire-adelaide", "finger-food-adelaide"],
  },

  "northern-adelaide-barossa": {
    path: "/catering/northern-adelaide-barossa",
    navLabel: "Northern Adelaide & Barossa",
    cardText: "Salisbury, Mawson Lakes, Elizabeth, Gawler and the Barossa Valley.",
    title: "Catering Northern Adelaide & Barossa | Food Truck | Enfes",
    // Mert to confirm: Parafield Gardens as the base, and travel to the Barossa.
    description:
      "Based in Parafield Gardens, we bring our gözleme food truck to Salisbury, Mawson Lakes, Elizabeth, Gawler and Barossa Valley events. Halal. Get a quote.",
    kicker: "northern adelaide",
    h1: "Catering across northern Adelaide and the Barossa",
    lead: "We’re based in Parafield Gardens, so the northern suburbs and the Barossa are close to home. Hand-rolled gözleme, cooked fresh at your party, wedding or community event.",
    photo: {
      slot: "landing-barossa.jpg",
      alt: "Families ordering at the Enfes Gözleme stall at an outdoor event in South Australia",
    },
    serviceType: "Catering",
    areaServed: [
      "Parafield Gardens",
      "Salisbury",
      "Mawson Lakes",
      "Elizabeth",
      "Gawler",
      "Barossa Valley",
      "South Australia",
    ],
    sections: [
      {
        heading: "Where we cater in the north",
        paragraphs: [],
        bullets: [
          "Salisbury and Parafield Gardens",
          "Mawson Lakes",
          "Elizabeth and the City of Playford",
          "Gawler",
          "Barossa Valley towns and wineries",
        ],
      },
      {
        heading: "Local, and festival-tested",
        paragraphs: [
          "Enfes is a family business from Adelaide’s north. The same gözleme has fed the crowds at Gluttony, the Lucky Dumpling Market and the Royal Adelaide Show, and we bring that to backyard parties, school fairs, weddings and winery events closer to home.",
        ],
      },
      {
        heading: "What we can do",
        paragraphs: [
          `Mini gözleme platters or a live gözleme station, for ${GUESTS}. All meat halal, with vegetarian and vegan options.`,
        ],
      },
    ],
    faqs: [
      {
        q: "Do you cater in the Barossa?",
        a: "Yes. Tell us your venue in the quote form and we’ll include everything in your quote.",
      },
      {
        q: "Where are you based?",
        a: "Parafield Gardens, in Adelaide’s northern suburbs.",
      },
      ...SHARED_FAQS,
    ],
    related: ["food-truck-hire-adelaide", "weddings-adelaide"],
  },
};

export const CATERING_SLUGS = Object.keys(CATERING_PAGES) as CateringSlug[];
