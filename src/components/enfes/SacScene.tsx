import { useEffect, useRef } from "react";
import gsap from "gsap";

import { CATERING_SECTION } from "@/config/content";
import { FULL_MOTION, REDUCED_MOTION, registerGsap } from "@/hooks/use-enfes-motion";

// The photo stops in straight lines at the sides and bottom; fade those edges into the page.
const EDGE_MASK =
  "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent), linear-gradient(to bottom, #000 88%, transparent)";
const SOFT_EDGES = {
  maskImage: EDGE_MASK,
  WebkitMaskImage: EDGE_MASK,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as const;

/**
 * The catering section's closing photo: a plate of gözleme that zooms in a little as you
 * scroll past, with the label underneath. No pin, so it never covers the cards above.
 */
export function SacScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(
      FULL_MOTION,
      () => {
        gsap.fromTo(
          "[data-sac-photo]",
          { scale: 0.88 },
          {
            scale: 1.06,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
        gsap.from("[data-sac-label]", {
          y: 40,
          opacity: 0,
          duration: 0.6,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: "[data-sac-label]", start: "top 90%" },
        });
      },
      el,
    );
    mm.add(REDUCED_MOTION, () => {}, el);
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="relative flex flex-col items-center px-6 pb-16 pt-10 md:pb-24">
      <div
        data-sac-photo
        className="relative w-[min(88vw,560px)]"
        style={{ aspectRatio: "1100 / 1169", ...SOFT_EDGES }}
      >
        <img
          src={`/images/${CATERING_SECTION.sacPhoto}`}
          alt="A plate of cheese and spinach gözleme with a lemon wedge"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </div>
      <p
        data-sac-label
        className="font-display mt-4 whitespace-nowrap text-3xl text-white drop-shadow-[4px_4px_0_var(--ink)] md:text-6xl"
      >
        {CATERING_SECTION.sacLabel}
      </p>
    </div>
  );
}
