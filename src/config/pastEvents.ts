// "As seen at" strip. Each logo comes from the organiser's own website and sits on a dark
// tile, because most of them are drawn in white or pale colours. An entry without a logo
// shows as a text badge. Remove a logo if its organiser asks.

import sevenNews from "@/assets/logos/7news.svg.asset.json";
import strikers from "@/assets/logos/adelaide-strikers.svg.asset.json";
import gluttony from "@/assets/logos/gluttony.webp.asset.json";
import groovin from "@/assets/logos/groovin-the-moo.webp.asset.json";
import harvestRock from "@/assets/logos/harvest-rock.svg.asset.json";
import luckyDumpling from "@/assets/logos/lucky-dumpling-market.webp.asset.json";
import royalShow from "@/assets/logos/royal-adelaide-show.svg.asset.json";
import saca from "@/assets/logos/saca.svg.asset.json";

/** `width` and `height` are the logo file's own proportions, so its space is kept while it loads. */
export type PastEventLogo = { src: string; width: number; height: number };
export type PastEvent = { name: string; years?: string; logo?: PastEventLogo };

export const PAST_EVENTS: PastEvent[] = [
  // Logo from luckydumplingmarket.com (same organiser).
  { name: "Gluttony", years: "2020 to 2025", logo: { src: gluttony.url, width: 720, height: 200 } },
  {
    name: "Lucky Dumpling Market",
    years: "2019 to 2024",
    logo: { src: luckyDumpling.url, width: 356, height: 240 },
  },
  {
    name: "Royal Adelaide Show",
    years: "2022, 2024, 2025",
    logo: { src: royalShow.url, width: 755, height: 393 },
  },
  { name: "Groovin the Moo", logo: { src: groovin.url, width: 350, height: 260 } },
  { name: "Spin-Off Festival" },
  { name: "Harvest Rock", logo: { src: harvestRock.url, width: 498, height: 52 } },
  { name: "Adelaide Strikers", logo: { src: strikers.url, width: 160, height: 80 } },
  { name: "SACA", logo: { src: saca.url, width: 59, height: 92 } },
  { name: "7NEWS", logo: { src: sevenNews.url, width: 425, height: 121 } },
];
