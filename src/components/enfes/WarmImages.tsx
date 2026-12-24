import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Once the page has finished loading, quietly start the photos further down, a few at a
 * time, in page order. By the time someone scrolls to them they are already there,
 * instead of starting to download only when they come into view. Skipped when the
 * visitor's browser asks to save data.
 */
export function WarmImages() {
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    let stopped = false;
    let timer: number | undefined;

    const run = () => {
      const imgs = Array.from(
        document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]'),
      ).filter((img) => !img.complete);
      let n = 0;
      const step = () => {
        if (stopped) return;
        imgs.slice(n, n + 4).forEach((img) => {
          img.loading = "eager";
        });
        n += 4;
        if (n < imgs.length) timer = window.setTimeout(step, 250);
      };
      step();
    };
    const start = () => {
      timer = window.setTimeout(() => {
        const idle = (
          window as Window & {
            requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
          }
        ).requestIdleCallback;
        if (idle) idle(run, { timeout: 2000 });
        else run();
      }, 1500);
    };

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      stopped = true;
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, [path]);

  return null;
}
