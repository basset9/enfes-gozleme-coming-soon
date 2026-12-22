// "As seen at" strip. Only add a logo once the organiser has given permission
// or supplied it in their stallholder/vendor pack. Until then the text badge shows.

export type PastEvent = { name: string; years?: string; logo?: string };

export const PAST_EVENTS: PastEvent[] = [
  { name: "Gluttony", years: "2020 to 2025" },
  { name: "Lucky Dumpling Market", years: "2019 to 2024" },
  { name: "Royal Adelaide Show", years: "2022, 2024, 2025" },
  { name: "Groovin the Moo" },
  { name: "Spin-Off Festival" },
  { name: "Harvest Rock" },
  { name: "Adelaide Strikers" },
  { name: "SACA" },
];
