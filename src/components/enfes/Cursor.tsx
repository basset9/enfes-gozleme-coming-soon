import { useEffect, useRef } from "react";

/** Small hollow circle that follows the mouse and grows over links and buttons. Desktop only. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";

    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tick = () => {
      cx += (x - cx) * (reduce ? 1 : 0.25);
      cy += (y - cy) * (reduce ? 1 : 0.25);
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.style.opacity = "1";
      const target = e.target as Element | null;
      el.classList.toggle("is-hover", !!target?.closest("a, button, [role='tab']"));
    };
    const onLeave = () => (el.style.opacity = "0");

    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="enfes-cursor hidden md:block" />;
}
