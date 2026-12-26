// Events Enfes has served at, for the "Trusted by" page (/trusted-by) and the quote form.
// Enfes's own years come from Zine and Mert's list (Dec 26, 2026). Where, when and what each
// event is were checked against the organisers' own sites, or the venue's, on Dec 26, 2026.
// Photos are real Enfes stall photos. They are not tied to a single event, so no caption says so.

import gluttony from "@/assets/logos/gluttony.webp.asset.json";
import groovin from "@/assets/logos/groovin-small.webp.asset.json";
import harvestRock from "@/assets/logos/harvest-rock.svg.asset.json";
import luckyDumpling from "@/assets/logos/lucky-dumpling-small.webp.asset.json";
import royalShow from "@/assets/logos/royal-show-readable.svg.asset.json";
import strikers from "@/assets/logos/strikers-readable.svg.asset.json";

export type TrustedLogo = { src: string; width: number; height: number; mono?: boolean };

export type TrustedEvent = {
  name: string;
  /** Years Enfes was there, as Zine and Mert gave them. */
  years?: number[];
  /** Shown instead of years, e.g. "2019 to 2024". */
  yearsLabel?: string;
  where: string;
  when?: string;
  blurb: string;
  photo: string;
  logo?: TrustedLogo;
};

/** Events with years, shown on the roadmap in order of Enfes's first year there. */
export const ROADMAP: TrustedEvent[] = [
  {
    name: "Lucky Dumpling Market",
    years: [2019, 2020, 2021, 2022, 2023, 2024],
    yearsLabel: "2019 to 2024",
    where: "Elder Park, Adelaide Riverbank",
    when: "Spring",
    blurb: "Food, bars and free entertainment on the Riverbank every spring. Enfes cooked there six seasons in a row.",
    photo: "events-1.jpg",
    logo: { src: luckyDumpling.url, width: 356, height: 240 },
  },
  {
    name: "Groovin’ the Moo",
    years: [2019],
    where: "Adelaide Showground",
    when: "April",
    blurb: "The touring music festival rolled into Adelaide Showground in April 2019.",
    photo: "events-3.jpg",
  },
  {
    name: "RNB Fridays Live",
    years: [2019],
    where: "Adelaide Showground",
    when: "November",
    blurb: "The big R&B and hip hop concert tour played Adelaide Showground in November 2019.",
    photo: "events-4.jpg",
  },
  {
    name: "Santos Tour Down Under",
    years: [2019, 2024],
    where: "Adelaide and regional South Australia",
    when: "January",
    blurb: "Australia’s biggest cycling race brings the world’s best riders and big roadside crowds to South Australia each January.",
    photo: "lp-food-truck-1.jpg",
  },
  {
    name: "Adelaide Fringe: Gluttony",
    years: [2021, 2022, 2024, 2025, 2026],
    where: "Rymill Park / Murlawirrapurka",
    when: "February to March",
    blurb: "One of the Fringe’s busiest hubs, with shows, bars and food all summer. Five Fringe seasons for Enfes so far.",
    photo: "events-5.jpg",
    logo: { src: gluttony.url, width: 720, height: 200, mono: true },
  },
  {
    name: "Royal Adelaide Show",
    years: [2022, 2023, 2025],
    where: "Adelaide Showground, Wayville",
    when: "Late August to September",
    blurb: "South Australia’s biggest yearly event: animals, rides, showbags and plenty of hungry families.",
    photo: "events-6.jpg",
    logo: { src: royalShow.url, width: 755, height: 393, mono: true },
  },
  {
    name: "Harvest Rock",
    years: [2022, 2023],
    where: "Rymill Park and King Rodney Park",
    blurb: "A music, food and wine festival in Adelaide’s East Parklands.",
    photo: "lp-food-truck-2.jpg",
    logo: { src: harvestRock.url, width: 498, height: 52, mono: true },
  },
  {
    name: "Adelaide Strikers, WBBL Cricket",
    years: [2022, 2023, 2024, 2025],
    yearsLabel: "2022 to 2025",
    where: "Karen Rolton Oval",
    when: "Summer",
    blurb: "Women’s Big Bash League games at Karen Rolton Oval, the Strikers’ home ground for the WBBL.",
    photo: "events-7.jpg",
    logo: { src: strikers.url, width: 160, height: 80 },
  },
  {
    name: "WOMADelaide",
    years: [2024, 2025, 2026],
    where: "Botanic Park / Tainmuntilla",
    when: "March long weekend",
    blurb: "Four days of music, art and dance from around the world under the trees of Botanic Park.",
    photo: "events-8.jpg",
  },
  {
    name: "Science Alive",
    years: [2024, 2025, 2026],
    where: "Adelaide Showground",
    when: "August",
    blurb: "Australia’s largest hands-on science and technology event.",
    photo: "lp-food-truck-3.jpg",
  },
  {
    name: "A Day on the Green: Take That",
    years: [2024],
    where: "Peter Lehmann Wines, Tanunda",
    when: "November",
    blurb: "Take That’s This Life tour came to the Barossa Valley for A Day on the Green in November 2024.",
    photo: "events-9.jpg",
  },
  {
    name: "Illuminate Adelaide: Supersonic",
    years: [2025],
    where: "Adelaide",
    when: "July",
    blurb: "One big night of electronic music during Illuminate Adelaide, the city’s winter festival of light and art.",
    photo: "lp-food-truck-4.jpg",
  },
  {
    name: "LIV Golf Adelaide",
    years: [2026],
    where: "The Grange Golf Club",
    when: "February",
    blurb: "LIV Golf’s Adelaide tournament at The Grange.",
    photo: "events-10.jpg",
  },
];

/** Big events without years on the list. */
export const MORE_EVENTS: TrustedEvent[] = [
  {
    name: "Adelaide 500",
    where: "Adelaide street circuit, East Parklands",
    when: "Late in the year",
    blurb: "The Supercars race through the city streets, with concerts and big crowds all weekend.",
    photo: "lp-food-truck-5.jpg",
  },
  {
    name: "Spin Off",
    where: "Adelaide Showground",
    when: "July",
    blurb: "A one-day music festival with a big line-up of Australian and international bands.",
    photo: "lp-food-truck-6.jpg",
  },
];

/** Festivals around South Australia. */
export const FESTIVALS: TrustedEvent[] = [
  { name: "Adelaide International Kite Festival", where: "Semaphore", when: "Easter long weekend", blurb: "A free beach festival with kites from around the world.", photo: "gallery-1.jpg" },
  { name: "Handpicked Festival", where: "Lake Breeze Wines, Langhorne Creek", when: "November", blurb: "Music and wine among the vines.", photo: "gallery-2.jpg" },
  { name: "Adelaide Medieval Festival", where: "Adelaide", blurb: "Knights, markets and medieval fun for the whole family.", photo: "gallery-3.jpg" },
  { name: "Adelaide Eid Festival & Halal Fest", where: "Adelaide", blurb: "Food, family and fun to celebrate Eid, plus Adelaide’s halal food festival.", photo: "gallery-4.jpg" },
  { name: "Sea & Vines", where: "McLaren Vale", when: "June long weekend", blurb: "Wineries across McLaren Vale open up for food, wine and music.", photo: "gallery-5.jpg" },
  { name: "Riverland Food & Wine Festival", where: "Berri riverfront", when: "March long weekend", blurb: "A full day of Riverland food, wine and live music on the Murray.", photo: "gallery-6.jpg" },
  { name: "Food Truck Carnivale", where: "Adelaide", blurb: "Food trucks, fire shows and live music over a weekend.", photo: "gallery-7.jpg" },
  { name: "Semaphore Music Festival", where: "Semaphore", when: "October long weekend", blurb: "Free music by the beach all long weekend.", photo: "gallery-8.jpg" },
  { name: "Hahndorf Christkindlmarkt", where: "Hahndorf", when: "December", blurb: "A European-style Christmas market in the Adelaide Hills.", photo: "insta-1.jpg" },
  { name: "Vegan Festival Adelaide", where: "Rundle Park / Kadlitpina", when: "December", blurb: "Adelaide’s vegan festival, running since 2007.", photo: "insta-2.jpg" },
];

export const TRUSTED_COUNT = ROADMAP.length + MORE_EVENTS.length + FESTIVALS.length;
export const TRUSTED_FIRST_YEAR = 2019;

/** The four logos shown at the top of the quote form and this page. */
export const TOP_LOGOS = ["Adelaide Fringe: Gluttony", "Royal Adelaide Show", "Lucky Dumpling Market", "Adelaide Strikers, WBBL Cricket"];
