// "As seen at" and "As seen on" strips.
// Logos are the organisers' and outlets' own marks, saved from their official
// websites into public/images/logos/. An entry with no logo shows its name in
// the same card, so a missing file never leaves a gap.

// mono: false keeps a logo in its own colours (for logos that read badly as one colour).
export type PastEvent = { name: string; years?: string; logo?: string; mono?: boolean };

export const PAST_EVENTS: PastEvent[] = [
  { name: "Gluttony", years: "2020 to 2025", logo: "/images/logos/gluttony.svg" },
  { name: "Lucky Dumpling Market", years: "2019 to 2024" },
  { name: "Royal Adelaide Show", years: "2022, 2024, 2025" },
  { name: "Groovin the Moo" },
  { name: "Spin-Off Festival" },
  { name: "Harvest Rock" },
  { name: "Adelaide Strikers" },
  { name: "SACA" },
];

// Press. Glam Adelaide: "CBD's Chesser Lane to host pop-up food festival",
// 16 Nov 2021 (Gaja Bazaar). 7NEWS: year to confirm with Mert.
export const PRESS: PastEvent[] = [
  { name: "Glam Adelaide", years: "2021", logo: "/images/logos/glam-adelaide.svg", mono: false },
  { name: "7NEWS" },
];
