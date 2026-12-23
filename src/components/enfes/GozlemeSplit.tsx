import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";

import { MENU_SECTION } from "@/config/content";
import { photoMedia } from "@/config/media";
import { FULL_MOTION, REDUCED_MOTION, registerGsap } from "@/hooks/use-enfes-motion";

/** Time between one photo and the next, in timeline seconds; most of it is a hold. */
const STEP = 0.8;
/** How long a photo takes to come in over the one before. */
const FADE = 0.35;
/** When the first change of photo starts. */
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
 * Pinned scroll moment: the gözleme gets eaten. The full plate, then each
 * photo replaces the one before until the plate is empty, and the end line appears on it.
 */
export function GozlemeSplit() {
  const ref = useRef<HTMLDivElement>(null);
  const plate = MENU_SECTION.plate;
  const last = plate.frames.length - 1;

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el || last < 0) return;
    const preload = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      el.querySelectorAll("img").forEach((image) => { image.loading = "eager"; });
      preload.disconnect();
    }, { rootMargin: "1000px" });
    preload.observe(el);
    const mm = gsap.matchMedia();
    mm.add(
      { motion: FULL_MOTION, desktop: "(min-width: 768px)" },
      (context) => {
        if (!context.conditions?.["motion"]) return;
        const desktop = !!context.conditions["desktop"];
        const frames = gsap.utils.toArray<HTMLElement>("[data-frame]", el);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: desktop ? "top top" : "top 85%",
            end: desktop ? "+=240%" : "bottom 35%",
            scrub: desktop ? 0.6 : true,
            pin: desktop,
            pinReparent: desktop,
            invalidateOnRefresh: true,
          },
        });
        // Each photo fades in on top of the one before, so the pieces that go simply vanish
        // off the plate; the one underneath is hidden once it's covered.
        frames.forEach((frame, i) => {
          if (i === 0) return;
          const at = FIRST + (i - 1) * STEP;
          tl.to(frame, { opacity: 1, duration: FADE, ease: "power1.inOut" }, at);
          const prev = frames[i - 1];
          if (prev) tl.set(prev, { opacity: 0 }, at + FADE);
        });
        const end = FIRST + last * STEP;
        // A slow push in while the plate empties, then a short hold on the empty plate.
        tl.fromTo("[data-plate]", { scale: 1 }, { scale: 1.05, duration: end, ease: "none" }, 0);
        if (plate.endLine) {
          // The words drop onto the empty plate one by one, landing like pieces being put
          // down, then the last word gets a little nibble: a wobble and a squash.
          const words = gsap.utils.toArray<HTMLElement>("[data-end-word]", el);
          const lastWord = words[words.length - 1];
          tl.set("[data-end-line]", { opacity: 1 }, end - 0.25).fromTo(
            words,
            { y: -70, opacity: 0, rotate: (i: number) => [-14, 10, -8, 12, -10][i % 5] ?? 0 },
            { y: 0, opacity: 1, rotate: 0, duration: 0.35, ease: "bounce.out", stagger: 0.09 },
            end - 0.25,
          );
          if (lastWord)
            tl.to(
              lastWord,
              {
                keyframes: [
                  { rotate: -8, scaleX: 0.9, scaleY: 1.08, duration: 0.08 },
                  { rotate: 7, scaleX: 1.06, scaleY: 0.94, duration: 0.08 },
                  { rotate: 0, scaleX: 1, scaleY: 1, duration: 0.12 },
                ],
                transformOrigin: "50% 80%",
              },
              ">0.05",
            );
        }
        tl.to({}, { duration: 0.4 });
      },
      el,
    );
    // Reduced motion: no pin, just the full plate.
    mm.add(
      REDUCED_MOTION,
      () => {
        gsap.utils
          .toArray<HTMLElement>("[data-frame]", el)
          .forEach((f, i) => gsap.set(f, { opacity: i === 0 ? 1 : 0 }));
      },
      el,
    );
    return () => { preload.disconnect(); mm.revert(); };
  }, [last, plate.endLine]);

  if (last < 0) return null;

  return (
    <div
      ref={ref}
      aria-label="Gözleme eaten piece by piece"
      className="relative flex h-[min(70svh,600px)] items-center justify-center overflow-hidden bg-cream-light px-6 md:h-[100svh]"
    >
      <div
        data-plate
        className="relative h-auto w-[min(92vw,80svh)] flex-none md:w-[min(70vw,82svh)]"
        style={{ aspectRatio: plate.ratio, ...SOFT_EDGES }}
      >
        <span className="sr-only">{plate.alt}</span>
        {plate.frames.map((f, i) => (
          <img
            key={f.src}
            data-frame
            {...photoMedia(f.src)}
            sizes="(max-width: 767px) 92vw, 70vw"
            loading="lazy"
            alt=""
            aria-hidden="true"
            decoding="async"
            className="absolute inset-0 h-full w-full object-contain"
            style={{ opacity: i === 0 ? 1 : 0 }}
          />
        ))}
        {plate.endLine && (
          <p
            data-end-line
            className="font-display pointer-events-none absolute inset-x-0 top-[42%] px-4 text-center text-4xl leading-tight text-coral md:text-6xl"
            style={{ opacity: 0 }}
          >
            {plate.endLine.split(" ").map((word, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span data-end-word className="inline-block">
                  {word}
                </span>
              </Fragment>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}
