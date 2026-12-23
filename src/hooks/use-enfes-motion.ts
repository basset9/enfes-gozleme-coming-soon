import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
export const FULL_MOTION = "(prefers-reduced-motion: no-preference)";

let registered = false;
export function registerGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    // Phones show and hide the address bar while scrolling. Recalculating every pinned scene
    // on each of those resizes made the scroll scenes jump or skip, so ignore them.
    ScrollTrigger.config({ ignoreMobileResize: true });
    watchPageHeight();
    registered = true;
  }
}

/**
 * Photos, videos and fonts that load after the page changes its height move every scene below
 * them, so their start and end points go stale and a scene can play off screen or not at all.
 * Recalculate whenever the page height really changes, a short moment after it settles.
 */
function watchPageHeight() {
  if (typeof ResizeObserver === "undefined") return;
  let timer = 0;
  let settled = 0;
  ScrollTrigger.addEventListener("refresh", () => {
    settled = document.documentElement.scrollHeight;
  });
  new ResizeObserver(() => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      const h = document.documentElement.scrollHeight;
      if (Math.abs(h - settled) > 2) ScrollTrigger.refresh();
    }, 250);
  }).observe(document.body);
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

/**
 * Site-wide scroll motion, wired by data attributes so sections stay simple:
 * - [data-reveal]  fades and slides up as it enters the viewport
 * - [data-stagger] its direct children reveal one after another
 * - [data-speed]   parallax: moves at a different speed to the content
 * - [data-bigword] the huge faint section word slides sideways
 * With reduced motion nothing runs, so every element simply shows its end state.
 */
export function useEnfesMotion(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    registerGsap();
    const el = root.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    // Phone content stays visible: long reveal delays look like empty sections during swipes.
    mm.add(`${FULL_MOTION} and (min-width: 768px)`, () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]", el).forEach((node) => {
        gsap.from(node, {
          y: 48,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]", el).forEach((group) => {
        gsap.from(group.children, {
          y: 70,
          opacity: 0,
          rotate: (i: number) => (i % 2 ? 3 : -3),
          duration: 0.9,
          ease: "back.out(1.4)",
          stagger: 0.18,
          scrollTrigger: { trigger: group, start: "top 82%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-speed]", el).forEach((node) => {
        const speed = parseFloat(node.dataset["speed"] || "0.3");
        const section = node.closest("section") ?? node;
        gsap.fromTo(
          node,
          { yPercent: -40 * speed },
          {
            yPercent: 40 * speed,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-float]", el).forEach((node, i) => {
        gsap.to(node, {
          y: "+=12",
          x: i % 2 ? "+=6" : "-=6",
          duration: 3 + (i % 4),
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-bigword]", el).forEach((node, i) => {
        const section = node.closest("section") ?? node;
        gsap.fromTo(
          node,
          { xPercent: i % 2 ? -42 : -58 },
          {
            xPercent: i % 2 ? -58 : -42,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    });

    // Images that load late change the page height; keep trigger positions right.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [root]);
}
