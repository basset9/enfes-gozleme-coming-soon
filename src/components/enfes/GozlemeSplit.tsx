import { useEffect, useRef } from "react";
import gsap from "gsap";

import { MENU_INTRO } from "@/config/menu";
import { FULL_MOTION, REDUCED_MOTION, registerGsap } from "@/hooks/use-enfes-motion";

// A folded half-moon gözleme, cut into wedge pieces from the centre of its flat edge.
const PIECES = 6;
const CX = 200;
const CY = 230;
const R = 170;

function wedgePath(i: number) {
  const a0 = Math.PI + (Math.PI * i) / PIECES;
  const a1 = Math.PI + (Math.PI * (i + 1)) / PIECES;
  const x0 = CX + R * Math.cos(a0);
  const y0 = CY + R * Math.sin(a0);
  const x1 = CX + R * Math.cos(a1);
  const y1 = CY + R * Math.sin(a1);
  return `M${CX} ${CY} L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`;
}

/**
 * Pinned scroll moment: the whole gözleme is cut into triangle pieces that drift apart
 * into a ring, then the menu line rises up in the middle.
 */
export function GozlemeSplit() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    const ring = {
      x: (i: number) => {
        const a = Math.PI + (Math.PI * (i + 0.5)) / PIECES;
        const ringAngle = (Math.PI * 2 * i) / PIECES - Math.PI / 2;
        return Math.cos(ringAngle) * 260 - Math.cos(a) * 60;
      },
      y: (i: number) => {
        const ringAngle = (Math.PI * 2 * i) / PIECES - Math.PI / 2;
        return Math.sin(ringAngle) * 200 + 60;
      },
      rotate: (i: number) => (i % 2 ? 140 : -120),
      scale: 0.55,
    };
    mm.add(
      FULL_MOTION,
      () => {
        const pieces = gsap.utils.toArray<SVGGElement>("[data-piece]", el);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "+=140%", scrub: 0.6, pin: true },
        });
        tl.to("[data-cutlines]", { opacity: 1, duration: 0.25 })
          .to(pieces, { ...ring, duration: 1, ease: "power2.inOut" }, ">")
          .to("[data-cutlines]", { opacity: 0, duration: 0.2 }, "<")
          .from("[data-split-line]", { y: 80, opacity: 0, duration: 0.5 }, "-=0.3");
      },
      el,
    );
    // Reduced motion: no pin, just show the end state (pieces in a ring, line in the middle).
    mm.add(
      REDUCED_MOTION,
      () => {
        gsap.set(gsap.utils.toArray<SVGGElement>("[data-piece]", el), ring);
      },
      el,
    );
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="relative flex h-[100svh] items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 400 300"
        className="h-auto w-[min(88vw,640px)] overflow-visible text-ink"
        aria-hidden="true"
      >
        {Array.from({ length: PIECES }, (_, i) => (
          <g
            key={i}
            data-piece
            style={{ transformOrigin: `${CX}px ${CY - 60}px`, transformBox: "view-box" }}
          >
            <path
              d={wedgePath(i)}
              fill="var(--sun)"
              fillOpacity="0.35"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* a few toasted spots */}
            <circle
              cx={CX + 0.6 * R * Math.cos(Math.PI + (Math.PI * (i + 0.5)) / PIECES)}
              cy={CY + 0.6 * R * Math.sin(Math.PI + (Math.PI * (i + 0.5)) / PIECES)}
              r="5"
              fill="currentColor"
              opacity="0.35"
            />
          </g>
        ))}
        <g data-cutlines opacity="0" stroke="var(--coral)" strokeWidth="3" strokeDasharray="6 6">
          {Array.from({ length: PIECES - 1 }, (_, i) => {
            const a = Math.PI + (Math.PI * (i + 1)) / PIECES;
            return (
              <line
                key={i}
                x1={CX}
                y1={CY}
                x2={CX + (R + 14) * Math.cos(a)}
                y2={CY + (R + 14) * Math.sin(a)}
              />
            );
          })}
        </g>
      </svg>
      <p
        data-split-line
        className="font-display absolute left-1/2 top-1/2 w-[min(80vw,520px)] -translate-x-1/2 -translate-y-1/2 text-center text-2xl text-ink md:text-4xl"
      >
        {MENU_INTRO}
      </p>
    </div>
  );
}
