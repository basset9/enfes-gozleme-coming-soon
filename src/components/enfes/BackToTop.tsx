import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Round "back to top" button, on every page.
 *
 * It scrolls with script instead of a #top link, so it works on pages with no #top, works
 * on every tap (a #top link did nothing once #top was already in the address), and leaves
 * the address alone. Phones can stop a smooth scroll part-way (a flick still moving, photos
 * loading above), so it checks shortly after and finishes the job with a jump if needed.
 */
export function BackToTop() {
  const [show, setShow] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > Math.max(600, window.innerHeight));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const goTop = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];

    const html = document.documentElement;
    const jump = () => {
      const before = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      html.style.scrollBehavior = before;
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      jump();
    } else {
      let userMoved = false;
      const stop = () => {
        userMoved = true;
      };
      window.addEventListener("wheel", stop, { passive: true, once: true });
      window.addEventListener("touchstart", stop, { passive: true, once: true });
      window.scrollTo({ top: 0, behavior: "smooth" });
      // Finish the job if the smooth scroll stopped short, unless the visitor took over.
      [900, 1800].forEach((ms) =>
        timers.current.push(
          window.setTimeout(() => {
            if (!userMoved && window.scrollY > 2) jump();
          }, ms),
        ),
      );
      timers.current.push(
        window.setTimeout(() => {
          window.removeEventListener("wheel", stop);
          window.removeEventListener("touchstart", stop);
        }, 1900),
      );
    }

  };

  return (
    <button
      type="button"
      onClick={goTop}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      style={{
        bottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))",
        right: "calc(1.25rem + env(safe-area-inset-right, 0px))",
      }}
      className={`round-btn fixed z-40 h-12 w-12 touch-manipulation bg-cream text-ink transition-opacity ${
        show ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <ArrowUp size={20} />
    </button>
  );
}
