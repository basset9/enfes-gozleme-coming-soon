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

/** Time between one photo and the next, in timeline seconds; most of it is a hold. */
const STEP = 0.8;
/** How long a photo takes to come in over the one before. */
const FADE = 0.35;
/** When the first change of photo starts, after the juice has burst. */
const FIRST = 0.45;

// The photos stop in straight lines at the sides and bottom; fade those edges into the page.
const EDGE_MASK =
  "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent), linear-gradient(to bottom, #000 88%, transparent)";
const SOFT_EDGES = {
  maskImage: EDGE_MASK,
  WebkitMaskImage: EDGE_MASK,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as const;

/**
 * Pinned scroll moment: the gözleme gets eaten. The full plate, juice from the lemon, then each
 * photo replaces the one before until one piece is left, each with its own line of words.
 */
export function GozlemeSplit() {
  const ref = useRef<HTMLDivElement>(null);
  const plate = MENU_SECTION.plate;
  const last = plate.frames.length - 1;
  const lines = plate.frames.flatMap((f) => (f.line ? [f.line] : []));

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el || last < 0) return;
    const mm = gsap.matchMedia();
    mm.add(
      FULL_MOTION,
      () => {
        const frames = gsap.utils.toArray<HTMLElement>("[data-frame]", el);
        const lineEls = gsap.utils.toArray<HTMLElement>("[data-plate-line]", el);
        let shown = 0;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=320%",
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
        // Each photo fades in on top of the one before, so the pieces that go simply vanish
        // off the plate; the one underneath is hidden once it's covered. A photo with a line brings it in.
        frames.forEach((frame, i) => {
          if (i === 0) return;
          const at = FIRST + (i - 1) * STEP;
          tl.to(frame, { opacity: 1, duration: FADE, ease: "power1.inOut" }, at);
          const prev = frames[i - 1];
          if (prev) tl.set(prev, { opacity: 0 }, at + FADE);
          if (!plate.frames[i]?.line) return;
          const out = lineEls[shown];
          const next = lineEls[shown + 1];
          shown += 1;
          if (out) tl.to(out, { y: -30, opacity: 0, duration: 0.2, ease: "power1.in" }, at);
          if (next)
            tl.fromTo(
              next,
              { y: 40, opacity: 0, scale: 0.9 },
              { y: 0, opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.6)" },
              at + 0.15,
            );
        });
        const end = FIRST + last * STEP;
        // A slow push in while the plate empties, then a short hold on the empty plate.
        tl.fromTo("[data-plate]", { scale: 1 }, { scale: 1.05, duration: end, ease: "none" }, 0);
        tl.to({}, { duration: 0.4 }, end);
      },
      el,
    );
    // Reduced motion: no pin, just the full plate and its line.
    mm.add(
      REDUCED_MOTION,
      () => {
        gsap.utils
          .toArray<HTMLElement>("[data-frame]", el)
          .forEach((f, i) => gsap.set(f, { opacity: i === 0 ? 1 : 0 }));
      },
      el,
    );
    return () => mm.revert();
  }, [last, plate.frames]);

  if (last < 0) return null;

  return (
    <div
      ref={ref}
      className="relative flex h-[100svh] flex-col items-center justify-center gap-6 overflow-hidden px-6 md:flex-row md:gap-12"
    >
      <div
        data-plate
        className="relative h-auto w-[min(88vw,58svh)] flex-none md:w-[min(52vw,72svh)]"
        style={{ aspectRatio: plate.ratio, ...SOFT_EDGES }}
      >
        <span className="sr-only">{plate.alt}</span>
        {plate.frames.map((f, i) => (
          <img
            key={f.src}
            data-frame
            src={`/images/${f.src}`}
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
      {/* A soft cream card; all lines share one spot in it and only the current one shows. */}
      <div className="pointer-events-none w-full max-w-md rounded-[2rem] bg-cream px-8 py-6 text-center shadow-[0_20px_50px_-30px_rgba(120,40,30,0.45)] md:w-[30rem] md:max-w-none md:px-10 md:py-9 md:text-left">
        <p className="grid">
          {lines.map((line, i) => (
            <span
              key={line}
              data-plate-line
              className="block [grid-area:1/1]"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <span className="block text-xs font-semibold uppercase tracking-[0.3em] text-coral/70">
                {String(i + 1).padStart(2, "0")} / {String(lines.length).padStart(2, "0")}
              </span>
              <span className="font-serif mt-2 block text-4xl font-medium italic leading-tight text-coral md:text-6xl">
                {line}
              </span>
            </span>
          ))}
        </p>
        <span aria-hidden="true" className="mx-auto mt-5 block h-px w-16 bg-coral/40 md:mx-0" />
      </div>
    </div>
  );
}
