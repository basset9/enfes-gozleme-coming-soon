import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";

import { GALLERY } from "@/config/content";

import { Photo } from "./Photo";

/** "See it in pictures": round button with circular text that opens a lightbox gallery. */
export const OPEN_GALLERY = "enfes:open-gallery";

export function Lightbox() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const go = useCallback(
    (d: number) => setIndex((i) => (i + d + GALLERY.length) % GALLERY.length),
    [],
  );

  // Other parts of the menu (the "See it in pictures" arrows) can open the gallery too.
  useEffect(() => {
    const openGallery = () => {
      setIndex(0);
      setOpen(true);
    };
    window.addEventListener(OPEN_GALLERY, openGallery);
    return () => window.removeEventListener(OPEN_GALLERY, openGallery);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  const ring = "SEE IT IN PICTURES · SEE IT IN PICTURES · ";

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setIndex(0);
          setOpen(true);
        }}
        className="relative flex h-36 w-36 items-center justify-center text-ink"
        aria-haspopup="dialog"
      >
        <svg
          viewBox="0 0 100 100"
          className="spin-slower absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <path
              id="enfes-pictures-circle"
              d="M50 50 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0"
            />
          </defs>
          <text className="fill-current text-[9.5px] font-bold tracking-[0.18em]">
            <textPath href="#enfes-pictures-circle">{ring}</textPath>
          </text>
        </svg>
        <span className="round-btn h-16 w-16 bg-coral text-white">
          <Images size={24} />
        </span>
        <span className="sr-only">See it in pictures</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo gallery"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/90 p-4"
          onClick={() => setOpen(false)}
        >
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Photo
              slot={GALLERY[index] ?? GALLERY[0] ?? ""}
              alt={`Gallery photo ${index + 1} of ${GALLERY.length}`}
              className="card-24 aspect-[4/3] w-full bg-cream object-cover"
            />
            <p className="mt-3 text-center text-sm text-cream">
              {index + 1} / {GALLERY.length}
            </p>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="round-btn absolute left-2 top-1/2 h-12 w-12 -translate-y-1/2 bg-cream text-ink"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="round-btn absolute right-2 top-1/2 h-12 w-12 -translate-y-1/2 bg-cream text-ink"
            >
              <ChevronRight size={20} />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close gallery"
              className="round-btn absolute -top-5 right-0 h-11 w-11 bg-coral text-white"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
