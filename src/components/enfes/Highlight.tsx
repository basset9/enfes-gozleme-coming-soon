import { Fragment } from "react";

/** Names and years worth catching at a glance in a long read. Longest first so they match whole. */
const TERMS = [
  "Gluttony at Adelaide Fringe",
  "Royal Adelaide Show",
  "Lucky Dumpling Market",
  "City of Onkaparinga Council",
  "Royal Adelaide Hospital",
  "City of Adelaide",
  "Adelaide Strikers",
  "Groovin’ the Moo",
  "Harvest Rock",
  "SA Pathology",
  "Glam Adelaide",
  "Gluttony",
  "Spin-Off",
  "7NEWS",
  "SACA",
].sort((a, b) => b.length - a.length);

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const PATTERN = new RegExp(`(${TERMS.map(escape).join("|")}|\\b(?:19|20)\\d{2}\\b)`, "g");

/** Marks festival, client and press names and years like a highlighter pen. */
export function Highlight({ text }: { text: string }) {
  const parts = text.split(PATTERN);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark
            key={i}
            className="rounded-sm bg-[linear-gradient(transparent_55%,color-mix(in_oklch,var(--coral)_30%,transparent)_55%)] px-0.5 font-semibold text-ink"
          >
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
