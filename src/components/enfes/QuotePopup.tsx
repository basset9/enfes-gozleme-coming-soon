import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

import { QUOTE_FRAME_URL, QUOTE_URL } from "@/config/site";

/** Tells WarmImages the quote form is in, so the photos further down can start. */
function quoteReady() {
  (window as Window & { __enfesQuoteReady?: boolean }).__enfesQuoteReady = true;
  window.dispatchEvent(new Event("enfes:quote-ready"));
}

/** True for a plain left click on a link to the quote page. */
function quoteLink(e: Event): HTMLAnchorElement | null {
  const target = e.target as Element | null;
  const a = target?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a || a.hasAttribute("data-no-popup")) return null;
  try {
    const url = new URL(a.href, window.location.href);
    const quote = new URL(QUOTE_URL);
    const norm = (p: string) => p.replace(/\/+$/, "");
    return url.host === quote.host && norm(url.pathname) === norm(quote.pathname) ? a : null;
  } catch {
    return null;
  }
}

/**
 * Every "Get a quote" link opens the owner app's quote form in a popup, so visitors never leave
 * the site. The form runs on WordPress as before, so bookings still land in the owner app.
 * Without JavaScript the links still go to the quote page.
 */
export function QuotePopup() {
  const [open, setOpen] = useState(false);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const preload = useCallback(() => setSrc((s) => s ?? QUOTE_FRAME_URL), []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      if (!quoteLink(e)) return;
      e.preventDefault();
      lastFocus.current = document.activeElement as HTMLElement | null;
      preload();
      setOpen(true);
    };
    // Start loading the form as soon as a finger or mouse heads for a quote button.
    const warm = (e: Event) => {
      if (quoteLink(e)) preload();
    };
    window.addEventListener("click", onClick, true);
    const warmEvents = ["pointerover", "touchstart", "focusin"] as const;
    warmEvents.forEach((t) => document.addEventListener(t, warm, { capture: true, passive: true }));
    return () => {
      window.removeEventListener("click", onClick, true);
      warmEvents.forEach((t) => document.removeEventListener(t, warm, { capture: true }));
    };
  }, [preload]);

  // Load the form quietly as soon as the page itself has loaded, before the photos further down
  // are fetched (WarmImages waits for "enfes:quote-ready"), so it is ready when someone presses
  // Get a quote. Skipped when the visitor has asked to save data.
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) {
      quoteReady();
      return;
    }
    if (document.readyState === "complete") preload();
    else window.addEventListener("load", preload, { once: true });
    return () => window.removeEventListener("load", preload);
  }, [preload]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lastFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

  if (!src) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Get a quote"
      aria-hidden={!open}
      className={`fixed inset-0 z-[95] flex items-end justify-center bg-ink/60 transition-opacity duration-300 md:items-center md:p-6 ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
      onClick={() => setOpen(false)}
    >
      <div
        className={`relative flex h-[100dvh] w-full flex-col overflow-hidden bg-cream-light transition-transform duration-300 ease-out md:h-[min(88vh,820px)] md:max-w-[640px] md:rounded-[28px] md:border-[3px] md:border-ink md:shadow-[6px_6px_0_0_var(--ink)] ${
          open ? "translate-y-0" : "translate-y-8"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-none items-center justify-between gap-3 border-b-2 border-ink bg-cream px-5 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
          <p className="font-display text-xl text-ink">Get a quote</p>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="round-btn h-10 w-10 bg-white text-ink"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
        <div className="relative min-h-0 flex-1">
          {!ready && (
            <div className="pointer-events-none absolute inset-0 grid place-items-center text-sm font-semibold text-ink/60">
              <div className="flex flex-col items-center gap-3">
                <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-cream border-t-coral" />
                Loading your quote
              </div>
            </div>
          )}
          {/* The form shows as soon as it starts drawing: the spinner sits behind the frame, which
              stays see-through until the form's page paints its own background. Before, the form
              stayed hidden until every logo, font and review photo inside it had finished. */}
          <iframe
            src={src}
            title="Enfes catering quote form"
            onLoad={() => {
              setReady(true);
              quoteReady();
            }}
            className="absolute inset-0 h-full w-full border-0 bg-transparent"
          />
        </div>
      </div>
    </div>
  );
}
