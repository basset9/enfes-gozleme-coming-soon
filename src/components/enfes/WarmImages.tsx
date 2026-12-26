import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Once the page and the quote form have loaded, quietly start the photos further down, a few at a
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
      }, 500);
    };

    // Wait for the quote form to finish loading first (it starts as soon as the page loads), so
    // these photos don't compete with it on a phone connection. Never wait more than 6 seconds.
    let begun = false;
    const begin = () => {
      if (begun || stopped) return;
      begun = true;
      start();
    };
    let cap: number | undefined;
    const onLoad = () => {
      cap = window.setTimeout(begin, 6000);
    };
    if ((window as Window & { __enfesQuoteReady?: boolean }).__enfesQuoteReady) begin();
    else window.addEventListener("enfes:quote-ready", begin, { once: true });
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      stopped = true;
      if (timer) window.clearTimeout(timer);
      if (cap) window.clearTimeout(cap);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("enfes:quote-ready", begin);
    };
  }, [path]);

  return null;
}
