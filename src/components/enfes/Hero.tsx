import { useEffect, useRef } from "react";
import gsap from "gsap";

import { HERO } from "@/config/content";
import { FULL_MOTION, registerGsap } from "@/hooks/use-enfes-motion";

import { DoodleField, type DoodlePlacement } from "./Doodle";
import { Drip } from "./Drip";
import { Logo } from "./Navbar";
import { Photo } from "./Photo";

const DOODLES: DoodlePlacement[] = [
  {
    name: "rollingPin",
    className: "left-[6%] top-[18%] h-20 w-20 md:h-28 md:w-28",
    speed: 0.4,
    rotate: -20,
  },
  { name: "lemon", className: "right-[10%] top-[14%] h-14 w-14 md:h-20 md:w-20", speed: 0.6 },
  {
    name: "spinach",
    className: "left-[22%] bottom-[14%] h-14 w-14 md:h-20 md:w-20",
    speed: 0.5,
    rotate: 25,
  },
  {
    name: "tea",
    className: "right-[24%] bottom-[10%] h-16 w-16 md:h-24 md:w-24",
    speed: 0.3,
    rotate: 10,
  },
  {
    name: "sac",
    className: "left-[40%] top-[8%] h-16 w-16 opacity-70 md:h-20 md:w-20",
    speed: 0.7,
  },
  {
    name: "gozleme",
    className: "right-[4%] bottom-[34%] h-16 w-16 md:h-24 md:w-24",
    speed: 0.5,
    rotate: -15,
  },
];

function ScrollBadge() {
  const text = "SCROLL · SCROLL · SCROLL · SCROLL · ";
  return (
    <a
      href="#intro"
      aria-label="Scroll down"
      className="relative mt-10 flex h-28 w-28 items-center justify-center text-white"
    >
      <svg
        viewBox="0 0 100 100"
        className="spin-slow absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <path id="enfes-scroll-circle" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text className="fill-current text-[10.5px] font-bold tracking-[0.2em]">
          <textPath href="#enfes-scroll-circle">{text}</textPath>
        </text>
      </svg>
      <span
        className="flex h-10 w-6 justify-center rounded-full border-2 border-white pt-1.5"
        aria-hidden="true"
      >
        <span className="mouse-wheel block h-2 w-1 rounded-full bg-white" />
      </span>
    </a>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(
      FULL_MOTION,
      () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        // The plates roll in from the sides, then turn as you scroll, like the pizzas in the
        // reference. The roll-in turns the outer box and the scroll turns the plate inside it.
        tl.from("[data-hero-left]", { xPercent: -120, rotate: -140, duration: 1.4 }, 0.1)
          .from("[data-hero-right]", { xPercent: 120, rotate: 140, duration: 1.4 }, 0.1)
          .from("[data-hero-copy] > *", { y: 40, opacity: 0, stagger: 0.12, duration: 0.8 }, 0.4);
        gsap.to("[data-hero-left]", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-right]", {
          yPercent: -14,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
        // The plates keep turning and grow bigger and bigger as you scroll down. The hero hides
        // anything past its edges, so a grown plate never widens the page on a phone.
        const grow = window.matchMedia("(min-width: 768px)").matches ? 1.7 : 1.5;
        gsap.to("[data-hero-left] [data-plate-spin]", {
          rotate: 120,
          scale: grow,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
        });
        gsap.to("[data-hero-right] [data-plate-spin]", {
          rotate: -120,
          scale: grow,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
        });
      },
      el,
    );
    return () => mm.revert();
  }, []);

  return (
    <>
      <section
        ref={ref}
        id="top"
        aria-label="Enfes Gözleme"
        className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-coral pb-16 pt-28 text-white"
      >
        <DoodleField items={DOODLES} className="text-white/80" />

        <div
          data-hero-left
          className="absolute -left-[18%] top-1/2 w-[46%] max-w-[560px] -translate-y-1/2 md:-left-[8%] md:w-[34%]"
        >
          <div data-plate-spin>
            <Photo
              slot={HERO.leftPhoto}
              alt="A plate of Enfes lamb and cheese gözleme"
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 767px) 46vw, 34vw"
              className="aspect-square w-full object-contain drop-shadow-2xl"
            />
          </div>
        </div>
        <div
          data-hero-right
          className="absolute -right-[18%] top-[58%] w-[46%] max-w-[560px] -translate-y-1/2 md:-right-[8%] md:w-[34%]"
        >
          <div data-plate-spin>
            <Photo
              slot={HERO.rightPhoto}
              alt="A plate of Enfes spinach and cheese gözleme with lemon and chilli"
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 767px) 46vw, 34vw"
              className="aspect-square w-full object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        <div
          data-hero-copy
          className="relative z-10 flex max-w-4xl flex-col items-center px-6 text-center"
        >
          <Logo light className="h-24 w-auto md:h-36" />
          <h1 className="font-display mt-6 text-[clamp(3rem,10vw,9rem)] text-white drop-shadow-[4px_4px_0_var(--ink)]">
            Hand-rolled
            <br />
            gözleme
          </h1>
          <ScrollBadge />
        </div>
      </section>
      <Drip from="var(--coral)" to="var(--cream-light)" />
    </>
  );
}
