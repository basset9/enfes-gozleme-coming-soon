import type { SVGProps } from "react";

export type DoodleName = "gozleme" | "rollingPin" | "sac" | "spinach" | "lemon" | "tea";

type DoodleProps = SVGProps<SVGSVGElement> & { name: DoodleName };

/** Simple hand-drawn style line doodles. Stroke uses currentColor. */
export function Doodle({ name, ...rest }: DoodleProps) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...rest}>
      <g {...common}>
        {name === "gozleme" && (
          <>
            <path d="M10 62 A40 40 0 0 1 90 62 Z" />
            <path d="M18 62 Q50 56 82 62" />
            <path d="M30 46 l4 3 M48 36 l3 4 M64 44 l4 2 M40 54 l3 2 M58 54 l4 1" />
          </>
        )}
        {name === "rollingPin" && (
          <>
            <rect x="24" y="40" width="52" height="20" rx="9" />
            <path d="M24 50 H8 M76 50 H92" />
            <circle cx="8" cy="50" r="4" />
            <circle cx="92" cy="50" r="4" />
            <path d="M36 44 v12 M50 44 v12 M64 44 v12" opacity="0.5" />
          </>
        )}
        {name === "sac" && (
          <>
            <path d="M12 64 Q50 24 88 64" />
            <path d="M8 66 H92" />
            <path d="M30 66 L24 84 M70 66 L76 84 M50 66 V86" />
            <path d="M40 30 q4 -8 0 -14 M52 28 q4 -8 0 -14 M64 30 q4 -8 0 -14" opacity="0.6" />
          </>
        )}
        {name === "spinach" && (
          <>
            <path d="M50 90 C20 70 18 30 50 10 C82 30 80 70 50 90 Z" />
            <path d="M50 90 V18" />
            <path d="M50 40 L36 30 M50 55 L32 46 M50 40 L64 30 M50 55 L68 46 M50 70 L38 63 M50 70 L62 63" />
          </>
        )}
        {name === "lemon" && (
          <>
            <circle cx="50" cy="50" r="34" />
            <circle cx="50" cy="50" r="26" />
            <path d="M50 24 V76 M24 50 H76 M32 32 L68 68 M68 32 L32 68" />
          </>
        )}
        {name === "tea" && (
          <>
            <path d="M34 20 Q28 40 36 58 Q40 70 36 80 H64 Q60 70 64 58 Q72 40 66 20 Z" />
            <path d="M33 32 H67" />
            <path d="M24 84 H76" />
            <path d="M44 12 q3 -5 0 -9 M56 12 q3 -5 0 -9" opacity="0.6" />
          </>
        )}
      </g>
    </svg>
  );
}

export type DoodlePlacement = {
  name: DoodleName;
  className: string;
  /** Parallax speed: 0 = still, higher moves more with scroll. */
  speed?: number;
  rotate?: number;
};

/** A scatter of floating doodles. Parallax is applied by useEnfesMotion via data-speed. */
export function DoodleField({
  items,
  className,
}: {
  items: DoodlePlacement[];
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}
    >
      {items.map((d, i) => (
        <div
          key={i}
          data-speed={d.speed ?? 0.3}
          data-float
          className={`absolute ${d.className}`}
          style={{ rotate: `${d.rotate ?? 0}deg` }}
        >
          <Doodle name={d.name} className="h-full w-full" />
        </div>
      ))}
    </div>
  );
}
