// Official appearance logos, displayed without background tiles.
// Keep unconfirmed logos as names rather than inventing a brand mark.

import sevenNews from "@/assets/logos/7news.svg.asset.json";
import glam from "@/assets/logos/glam-adelaide-small.webp.asset.json";
import spinOff from "@/assets/logos/spin-off-lossless.webp.asset.json";
import onkaparinga from "@/assets/logos/city-of-onkaparinga-lossless.webp.asset.json";
import adelaide from "@/assets/logos/city-of-adelaide-small.webp.asset.json";
import hospital from "@/assets/logos/royal-adelaide-hospital-lossless.webp.asset.json";
import pathology from "@/assets/logos/sa-pathology.svg.asset.json";
import strikers from "@/assets/logos/strikers-readable.svg.asset.json";
import gluttony from "@/assets/logos/gluttony.webp.asset.json";
import groovin from "@/assets/logos/groovin-small.webp.asset.json";
import harvestRock from "@/assets/logos/harvest-rock.svg.asset.json";
import luckyDumpling from "@/assets/logos/lucky-dumpling-small.webp.asset.json";
import royalShow from "@/assets/logos/royal-show-readable.svg.asset.json";
import saca from "@/assets/logos/saca-readable.svg.asset.json";

/** `width` and `height` are the logo file's own proportions, so its space is kept while it loads. */
export type PastEventLogo = { src: string; width: number; height: number };
export type PastEvent = { name: string; years?: string; catering?: boolean; logo?: PastEventLogo; href?: string };

export const PAST_EVENTS: PastEvent[] = [
  // Logo from luckydumplingmarket.com (same organiser).
  { name: "Gluttony", years: "2020–2025", logo: { src: gluttony.url, width: 720, height: 200 } },
  {
    name: "Lucky Dumpling Market",
    years: "2019–2024",
    logo: { src: luckyDumpling.url, width: 356, height: 240 },
  },
  {
    name: "Royal Adelaide Show",
    years: "2022 · 2024–2025",
    logo: { src: royalShow.url, width: 755, height: 393 },
  },
  { name: "Groovin’ the Moo", logo: { src: groovin.url, width: 309, height: 113 } },
  { name: "Spin-Off", logo: { src: spinOff.url, width: 666, height: 194 } },
  { name: "Harvest Rock", logo: { src: harvestRock.url, width: 498, height: 52 } },
  { name: "Adelaide Strikers", logo: { src: strikers.url, width: 160, height: 80 } },
  { name: "SACA", logo: { src: saca.url, width: 59, height: 92 } },
  {
    name: "City of Adelaide",
    catering: true,
    logo: { src: adelaide.url, width: 495, height: 159 },
  },
  {
    name: "City of Onkaparinga Council",
    catering: true,
    logo: { src: onkaparinga.url, width: 150, height: 40 },
  },
  {
    name: "Royal Adelaide Hospital",
    catering: true,
    logo: { src: hospital.url, width: 600, height: 423 },
  },
  { name: "SA Pathology", catering: true, logo: { src: pathology.url, width: 295, height: 90 } },
];

export const PRESS_LOGOS: PastEvent[] = [
  { name: "7NEWS", logo: { src: sevenNews.url, width: 425, height: 121 } },
  {
    name: "Glam Adelaide",
    logo: { src: glam.url, width: 284, height: 334 },
    href: "https://glamadelaide.com.au/adelaide-to-host-australias-first-ever-nardugan-turkish-winter-solstice-festival/",
  },
  // Zine's file, pink background removed and the lettering set in the Fringe's own pink.
  {
    name: "Adelaide Fringe",
    logo: { src: "/images/logos/adelaide-fringe.webp", width: 480, height: 156 },
    href: "https://www.adelaidenow.com.au/entertainment/adelaide-fringe/adelaide-fringe-taste-test-2020-gluttony-and-rcc/news-story/4788856a5960fa7a69d9c3998d96b5cf",
  },
];
