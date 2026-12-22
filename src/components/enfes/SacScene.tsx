import { useEffect, useRef } from "react";
import gsap from "gsap";

import { CATERING_SECTION } from "@/config/content";
import { FULL_MOTION, REDUCED_MOTION, registerGsap } from "@/hooks/use-enfes-motion";

import { Doodle } from "./Doodle";
import { Photo } from "./Photo";

const FILLING = Array.from({ length: 22 }, (_, i) => {
  const a = (i * 137.5 * Math.PI) / 180;
  const r = 20 + ((i * 37) % 95);
  return { cx: 200 + r * Math.cos(a), cy: 200 + r * Math.sin(a), green: i % 3 === 0 };
});

/**
 * Pinned scroll moment, the "sac" story: a rolling pin rolls a ball of dough into a thin
 * round sheet on the sac, the filling goes on, the sheet folds over, and the drawing
 * cross-fades into the real photo with the label "GÖZLEME OF THE DAY".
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
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "+=220%", scrub: 0.6, pin: true },
        });
        tl.set("[data-dough]", { scale: 0.18, transformOrigin: "200px 200px" })
          .set("[data-filling] circle", { opacity: 0, scale: 0, transformOrigin: "center" })
          .fromTo(
            "[data-pin]",
            { x: -260, rotate: -8 },
            { x: 260, rotate: 8, duration: 1, ease: "none" },
          )
          .to("[data-dough]", { scale: 1, duration: 1, ease: "power1.out" }, "<")
          .to("[data-pin]", { x: 420, opacity: 0, duration: 0.4 })
          .to("[data-filling] circle", { opacity: 1, scale: 1, stagger: 0.03, duration: 0.3 }, "<")
          .to("[data-dough-top]", { scaleY: 0, duration: 0.35, ease: "power2.in" })
          .to("[data-fold]", { scaleY: 1, duration: 0.35, ease: "power2.out" })
          .to("[data-filling]", { opacity: 0, duration: 0.3 }, "<0.3")
          .to("[data-drawing]", { opacity: 0, scale: 0.9, duration: 0.5 })
          .fromTo(
            "[data-sac-photo]",
            { opacity: 0, scale: 0.85 },
            { opacity: 1, scale: 1, duration: 0.5 },
            "<",
          )
          .fromTo(
            "[data-sac-label]",
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.4 },
            "-=0.2",
          );
      },
      el,
    );
    mm.add(
      REDUCED_MOTION,
      () => {
        gsap.set("[data-drawing]", { opacity: 0 });
        gsap.set("[data-sac-photo], [data-sac-label]", { opacity: 1 });
      },
      el,
    );
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="relative flex h-[100svh] items-center justify-center overflow-hidden">
      <div className="relative aspect-square w-[min(84vw,72svh,620px)]">
        {/* The sac seen from above */}
        <div className="absolute inset-[6%] rounded-full border-4 border-ink bg-ink shadow-[inset_0_0_60px_rgba(0,0,0,0.6)]" />
        {/* Doodle pieces rotating around it */}
        <div className="spin-slower absolute inset-0 text-white" aria-hidden="true">
          {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <div
              key={deg}
              className="absolute left-1/2 top-1/2 h-[14%] w-[14%]"
              style={{
                transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-50%) translateY(-300%)`,
              }}
            >
              <Doodle name={i % 2 ? "spinach" : "gozleme"} className="h-full w-full" />
            </div>
          ))}
        </div>

        <svg
          data-drawing
          viewBox="0 0 400 400"
          className="absolute inset-[10%] h-[80%] w-[80%] overflow-visible"
          aria-hidden="true"
        >
          <g data-dough>
            <path
              data-dough-top
              d="M50 200 A150 150 0 0 1 350 200 Z"
              fill="var(--cream)"
              stroke="var(--cream-light)"
              strokeWidth="4"
              style={{ transformOrigin: "200px 200px" }}
            />
            <path
              d="M50 200 A150 150 0 0 0 350 200 Z"
              fill="var(--cream)"
              stroke="var(--cream-light)"
              strokeWidth="4"
            />
          </g>
          <g data-filling>
            {FILLING.map((f, i) => (
              <circle
                key={i}
                cx={f.cx}
                cy={f.cy}
                r={f.green ? 9 : 6}
                fill={f.green ? "oklch(0.55 0.14 145)" : "var(--sun)"}
              />
            ))}
          </g>
          {/* The fold: the top half flips down over the filling, leaving a half-moon */}
          <path
            data-fold
            d="M50 200 A150 150 0 0 0 350 200 Z"
            fill="var(--sun)"
            fillOpacity="0.9"
            stroke="var(--cream-light)"
            strokeWidth="4"
            style={{ transform: "scaleY(0)", transformOrigin: "200px 200px" }}
          />
          <g data-pin className="text-cream" style={{ transformOrigin: "200px 200px" }}>
            <g transform="translate(110 120) scale(1.8)">
              <Doodle name="rollingPin" width={100} height={100} />
            </g>
          </g>
        </svg>

        <div data-sac-photo className="absolute inset-[8%] opacity-0">
          <Photo
            slot={CATERING_SECTION.sacPhoto}
            alt="A stack of gözleme in front of the hot plate"
            className="h-full w-full rounded-full object-contain"
          />
        </div>
      </div>
      <p
        data-sac-label
        className="font-display absolute bottom-[8%] left-1/2 -translate-x-1/2 whitespace-nowrap text-4xl text-white opacity-0 drop-shadow-[4px_4px_0_var(--ink)] md:text-7xl"
      >
        {CATERING_SECTION.sacLabel}
      </p>
    </div>
  );
}
