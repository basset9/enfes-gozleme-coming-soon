import { useEffect, useRef } from "react";
import gsap from "gsap";

import { CATERING_SECTION } from "@/config/content";
import { photoMedia } from "@/config/media";
import { FULL_MOTION, REDUCED_MOTION, registerGsap } from "@/hooks/use-enfes-motion";

import { Doodle } from "./Doodle";

/** Time between one step and the next, in timeline seconds; most of it is a hold. */
const STEP = 0.8;
/** How long a step's photo takes to come in over the one before. */
const FADE = 0.35;

/**
 * Pinned scroll moment, the "sac" story told with photos: dough ball, rolled thin, filling on,
 * cooking on the sac, finished. Each photo sits round inside the dark rim of the pan and fades
 * into the next as you scroll, then "GÖZLEME OF THE DAY" comes up under the finished one.
 */
export function SacScene() {
  const ref = useRef<HTMLDivElement>(null);
  const steps = CATERING_SECTION.sacSteps;

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el) return;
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
        const photos = gsap.utils.toArray<HTMLElement>("[data-step]", el);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: desktop ? "top top" : "top 85%",
            end: desktop ? "+=200%" : "bottom 35%",
            scrub: desktop ? 0.6 : true,
            pin: desktop,
            pinReparent: desktop,
            invalidateOnRefresh: true,
          },
        });
        // The pan turns slowly the whole time, like it does over the fire.
        const panEnd = 0.3 + (photos.length - 1) * STEP + 0.4;
        tl.fromTo(
          "[data-pan-photos]",
          { rotate: -6 },
          { rotate: 6, duration: panEnd, ease: "none" },
          0,
        );
        photos.forEach((photo, i) => {
          if (i === 0) return;
          const at = 0.3 + (i - 1) * STEP;
          tl.fromTo(
            photo,
            { opacity: 0, scale: 1.08 },
            { opacity: 1, scale: 1, duration: FADE },
            at,
          );
          const prev = photos[i - 1];
          if (prev) tl.set(prev, { opacity: 0 }, at + FADE);
        });
        // The finished gözleme: the pan grows a touch and the label comes up.
        tl.to("[data-pan]", { scale: 1.04, duration: 0.4, ease: "power1.out" }, panEnd)
          .fromTo(
            "[data-sac-label]",
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.4 },
            "-=0.2",
          )
          .to({}, { duration: 0.3 });
      },
      el,
    );
    mm.add(
      REDUCED_MOTION,
      () => {
        // No pin: show the finished gözleme and the label.
        gsap.utils
          .toArray<HTMLElement>("[data-step]", el)
          .forEach((p, i, all) => gsap.set(p, { opacity: i === all.length - 1 ? 1 : 0 }));
        gsap.set("[data-sac-label]", { opacity: 1 });
      },
      el,
    );
    return () => { preload.disconnect(); mm.revert(); };
  }, []);

  return (
    <div ref={ref} aria-label="Gözleme cooking sequence" className="relative flex h-[min(60svh,520px)] items-center justify-center overflow-hidden bg-coral md:h-[100svh]">
      <div className="relative aspect-square w-[min(84vw,72svh,620px)]">
        {/* Doodle pieces rotating around the pan */}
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

        {/* The sac seen from above: a dark rim, with each step's photo round inside it */}
        <div
          data-pan
          className="absolute inset-[6%] rounded-full border-[6px] border-ink bg-ink p-[3%] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)]"
        >
          <div data-pan-photos className="relative h-full w-full overflow-hidden rounded-full">
            {steps.map((s, i) => (
              <img
                key={s.src}
                data-step
                {...photoMedia(s.src)}
                sizes="(max-width: 767px) 74vw, 620px"
                alt={s.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ opacity: i === 0 ? 1 : 0 }}
              />
            ))}
          </div>
        </div>
      </div>
      <p
        data-sac-label
        className="font-display absolute bottom-[8%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[clamp(1.4rem,6vw,4.5rem)] text-white opacity-0 drop-shadow-[4px_4px_0_var(--ink)]"
      >
        {CATERING_SECTION.sacLabel}
      </p>
    </div>
  );
}
