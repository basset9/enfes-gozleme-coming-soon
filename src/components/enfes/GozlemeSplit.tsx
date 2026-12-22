import { useEffect, useRef } from "react";
import gsap from "gsap";

import { MENU_SECTION } from "@/config/content";
import { FULL_MOTION, REDUCED_MOTION, registerGsap } from "@/hooks/use-enfes-motion";

// Juice drops: where each flies (in % of its own box) before falling, and its size.
const JUICE = [
  { x: -260, y: -140, size: 0.9 },
  { x: -180, y: -220, size: 0.6 },
  { x: -320, y: -60, size: 0.7 },
  { x: -120, y: -260, size: 0.5 },
  { x: -380, y: -180, size: 0.55 },
  { x: -220, y: -40, size: 0.8 },
  { x: -60, y: -200, size: 0.45 },
  { x: -300, y: -260, size: 0.5 },
  { x: -140, y: -120, size: 0.65 },
];

/** How long each frame takes to come in, in timeline seconds. */
const STEP = 0.6;
/** When the first change of frame starts, after the juice has burst. */
const FIRST = 0.2;

/**
 * Pinned scroll moment: the whole plate of gözleme, then juice from the lemon, then the pieces
 * pulled apart with the cheese stretching (one photo fading into the next), then the words.
 */
export function GozlemeSplit() {
  const ref = useRef<HTMLDivElement>(null);
  const plate = MENU_SECTION.plate;
  const last = plate.frames.length - 1;

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el || last < 0) return;
    const mm = gsap.matchMedia();
    mm.add(
      FULL_MOTION,
      () => {
        const frames = gsap.utils.toArray<HTMLElement>("[data-frame]", el);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=200%",
            scrub: 0.6,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
        // Juice bursts out of the lemon and falls over the gözleme.
        tl.to(
          "[data-juice]",
          {
            opacity: 1,
            xPercent: (i: number) => JUICE[i]?.x ?? 0,
            yPercent: (i: number) => JUICE[i]?.y ?? 0,
            duration: 0.2,
            ease: "power2.out",
            stagger: 0.01,
          },
          0,
        ).to(
          "[data-juice]",
          { yPercent: "+=520", opacity: 0, duration: 0.35, ease: "power2.in", stagger: 0.015 },
          0.2,
        );
        // Each photo fades in over the one before; the one before goes once the new one is
        // mostly there, so the gaps between the pieces open up gently.
        frames.forEach((frame, i) => {
          if (i === 0) return;
          const at = FIRST + (i - 1) * STEP;
          tl.to(frame, { opacity: 1, duration: STEP, ease: "power1.inOut" }, at);
          const prev = frames[i - 1];
          if (prev)
            tl.to(prev, { opacity: 0, duration: STEP / 2, ease: "power1.in" }, at + STEP / 2);
        });
        const end = FIRST + last * STEP;
        // A slow push in while the pieces come apart.
        tl.fromTo("[data-plate]", { scale: 1 }, { scale: 1.06, duration: end, ease: "none" }, 0);
        tl.from(
          "[data-plate-word]",
          { y: 50, opacity: 0, scale: 0.85, duration: 0.35, stagger: 0.18, ease: "back.out(1.6)" },
          end - 0.1,
        );
      },
      el,
    );
    // Reduced motion: no pin, just the last photo and the words.
    mm.add(
      REDUCED_MOTION,
      () => {
        gsap.utils
          .toArray<HTMLElement>("[data-frame]", el)
          .forEach((f, i) => gsap.set(f, { opacity: i === last ? 1 : 0 }));
      },
      el,
    );
    return () => mm.revert();
  }, [last]);

  if (last < 0) return null;

  return (
    <div
      ref={ref}
      className="relative flex h-[100svh] flex-col items-center justify-center gap-6 overflow-hidden px-6 md:flex-row md:gap-12"
    >
      <div
        data-plate
        className="relative h-auto w-[min(88vw,58svh)] flex-none md:w-[min(52vw,72svh)]"
        style={{ aspectRatio: plate.ratio }}
      >
        <span className="sr-only">{plate.alt}</span>
        {plate.frames.map((src, i) => (
          <img
            key={src}
            data-frame
            src={`/images/${src}`}
            alt=""
            aria-hidden="true"
            decoding="async"
            className="absolute inset-0 h-full w-full object-contain"
            style={{ opacity: i === 0 ? 1 : 0 }}
          />
        ))}
        {/* Lemon juice: drops burst from the lemon and fall over the gözleme */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute h-[10%] w-[10%] overflow-visible"
          style={{ left: `${plate.lemon.x - 5}%`, top: `${plate.lemon.y - 5}%` }}
          viewBox="0 0 100 100"
        >
          {JUICE.map((d, i) => (
            <g key={i} data-juice style={{ opacity: 0 }}>
              <path
                d="M50 20 C60 38 68 50 68 62 A18 18 0 0 1 32 62 C32 50 40 38 50 20 Z"
                fill="oklch(0.92 0.15 100 / 0.85)"
                stroke="oklch(0.78 0.15 90)"
                strokeWidth="2"
                transform={`scale(${d.size})`}
                style={{ transformOrigin: "50px 50px" }}
              />
              <circle
                cx="44"
                cy="58"
                r="4"
                fill="white"
                opacity="0.8"
                transform={`scale(${d.size})`}
                style={{ transformOrigin: "50px 50px" }}
              />
            </g>
          ))}
        </svg>
      </div>
      <p className="pointer-events-none flex flex-col items-center gap-2 text-center md:items-start md:text-left">
        {plate.words.map((w) => (
          <span key={w.text} data-plate-word className="block">
            <span
              className={
                w.style === "script"
                  ? "font-script block text-5xl text-coral md:text-7xl"
                  : "font-display block whitespace-nowrap text-3xl text-ink md:text-5xl"
              }
            >
              {w.text}
            </span>
            {w.note && (
              <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.2em] text-ink/60 md:text-sm">
                {w.note}
              </span>
            )}
          </span>
        ))}
      </p>
    </div>
  );
}
