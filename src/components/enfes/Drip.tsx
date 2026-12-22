import { useId } from "react";

/**
 * Section border: a row of mandala petals hanging from the section above, with a dotted
 * inner line, a small bud in each petal and a band of beads, in the spirit of the mandala
 * in the Enfes logo. `from` is the colour of the section above, `to` the one below.
 * (The component keeps its old name, Drip, so the sections don't need to change.)
 */
export function Drip({ from, to, flip = false }: { from: string; to: string; flip?: boolean }) {
  const id = useId().replace(/:/g, "");
  const detail = "rgba(255,255,255,0.6)";
  return (
    <div aria-hidden="true" className="relative -mt-px leading-[0]" style={{ background: to }}>
      <svg
        className="block w-full"
        height="84"
        style={flip ? { transform: "scaleX(-1)" } : undefined}
      >
        <defs>
          <pattern id={`petals-${id}`} width="60" height="84" patternUnits="userSpaceOnUse">
            <rect width="60" height="16" fill={from} />
            <path d="M0 15 C7 36 21 58 30 80 C39 58 53 36 60 15 Z" fill={from} />
            <path
              d="M8 19 C14 37 24 55 30 68 C36 55 46 37 52 19"
              fill="none"
              stroke={detail}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="0 6"
            />
            <path d="M30 30 C34 36 34 42 30 46 C26 42 26 36 30 30 Z" fill={detail} />
            <circle cx="30" cy="52" r="2.2" fill={detail} />
            <circle cx="0" cy="8" r="3" fill="none" stroke={detail} strokeWidth="1.6" />
            <circle cx="15" cy="8" r="1.6" fill={detail} />
            <circle cx="30" cy="8" r="3" fill="none" stroke={detail} strokeWidth="1.6" />
            <circle cx="45" cy="8" r="1.6" fill={detail} />
            <circle cx="60" cy="8" r="3" fill="none" stroke={detail} strokeWidth="1.6" />
          </pattern>
        </defs>
        <rect width="100%" height="84" fill={`url(#petals-${id})`} />
      </svg>
    </div>
  );
}
