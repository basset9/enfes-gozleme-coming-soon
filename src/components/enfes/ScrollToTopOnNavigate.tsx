import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";

/**
 * Every move to another page opens it at the top, back and forward included.
 * Links to a section on another page (like /#menu) go to that section.
 *
 * The page's smooth scrolling and the pinned scroll scenes on the home page could leave a
 * new page part-way down, so this jumps straight to the top and checks again once the new
 * page has laid out. It stops checking as soon as the visitor scrolls themselves.
 */
export function ScrollToTopOnNavigate() {
  const router = useRouter();

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";

    let timers: number[] = [];
    let userMoved = false;
    const markMoved = () => {
      userMoved = true;
    };
    const clear = () => {
      timers.forEach((t) => window.clearTimeout(t));
      timers = [];
    };
    const jumpTop = () => {
      if (userMoved) return;
      const html = document.documentElement;
      const before = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      html.style.scrollBehavior = before;
    };

    const unsubscribe = router.subscribe("onResolved", (e) => {
      if (!e.pathChanged) return;
      clear();
      userMoved = false;
      const hash = e.toLocation.hash;
      if (hash) {
        // A link to a section on another page (like Menu in the footer): go to that section
        // once the new page has laid out, since its height keeps changing as it loads.
        const toSection = () => {
          if (userMoved) return;
          const el = document.getElementById(hash);
          if (!el) return;
          const html = document.documentElement;
          const before = html.style.scrollBehavior;
          html.style.scrollBehavior = "auto";
          el.scrollIntoView({ block: "start" });
          html.style.scrollBehavior = before;
        };
        [100, 400, 900].forEach((ms) => timers.push(window.setTimeout(toSection, ms)));
        return;
      }
      jumpTop();
      requestAnimationFrame(jumpTop);
      [60, 200, 500].forEach((ms) => timers.push(window.setTimeout(jumpTop, ms)));
    });

    window.addEventListener("wheel", markMoved, { passive: true });
    window.addEventListener("touchmove", markMoved, { passive: true });
    window.addEventListener("keydown", markMoved);
    return () => {
      unsubscribe();
      clear();
      window.removeEventListener("wheel", markMoved);
      window.removeEventListener("touchmove", markMoved);
      window.removeEventListener("keydown", markMoved);
    };
  }, [router]);

  return null;
}
