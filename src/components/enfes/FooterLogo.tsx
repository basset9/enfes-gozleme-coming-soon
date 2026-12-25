import { useEffect, useRef, useState } from "react";

/**
 * Footer logo with a one-time cinematic build, the first time it scrolls into view:
 * the mandala pattern sweeps round and grows into place, then the "Enfes Delights"
 * writing opens out from the centre with a soft glow. The logo is two layers
 * (pattern and writing) cut from enfes-logo-light.png.
 * Without JavaScript, or with reduced motion on, the full logo just shows as normal.
 */
export function FooterLogo() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "armed" | "play">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    setState("armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("play");
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`footer-logo relative aspect-[408/386] h-24 ${
        state === "armed" ? "footer-logo-armed" : state === "play" ? "footer-logo-play" : ""
      }`}
    >
      <img
        src="/enfes-logo-light-pattern.webp"
        alt=""
        aria-hidden="true"
        className="footer-logo-pattern absolute inset-0 h-full w-full"
      />
      <img
        src="/enfes-logo-light-writing.webp"
        alt="Enfes Gözleme"
        className="footer-logo-writing absolute inset-0 h-full w-full"
      />
    </div>
  );
}
