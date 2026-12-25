import { useEffect, useRef, useState } from "react";

import { Logo } from "./Navbar";

/**
 * Footer logo that "stamps" into place once, the first time it scrolls into view.
 * Without JavaScript, or with reduced motion on, the logo just shows as normal.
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
      className={state === "armed" ? "footer-logo-armed" : state === "play" ? "footer-logo-play" : ""}
    >
      <Logo light className="h-24 w-auto" />
    </div>
  );
}
