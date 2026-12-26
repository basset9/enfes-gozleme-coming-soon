import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";

import { GALLERY } from "@/config/content";

import { Photo } from "./Photo";

export type GalleryPhoto = { slot: string; alt: string };

/**
 * Full-screen photo viewer, shared by the home page's "See it in pictures" button and the
 * catering pages' galleries. Arrow keys move, Escape closes.
 */
export function GalleryDialog({
  photos,
  index,
  onIndex,
  onClose,
  contain = false,
}: {
  photos: GalleryPhoto[];
  /** Show the whole photo (mixed portrait and landscape) instead of a 4:3 crop. */
  contain?: boolean;
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const go = useCallback(
    (d: number) => onIndex((index + d + photos.length) % photos.length),
    [index, onIndex, photos.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [go, onClose]);

  const photo = photos[index] ?? photos[0];
  if (!photo || typeof document === "undefined") return null;
  // Rendered straight into <body>: inside an animated section the viewer was trapped in that
  // section (under the top menu, with no way to close it on desktop).
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close gallery"
        className="round-btn absolute right-4 top-4 z-10 h-12 w-12 bg-coral text-white"
      >
        <X size={22} />
      </button>
      <div
        className="relative w-full"
        // Keep the whole photo on screen on short desktop windows (4:3 photo plus its counter).
        style={{ maxWidth: contain ? "56rem" : "min(56rem, calc((100dvh - 6rem) * 4 / 3))" }}
        onClick={(e) => e.stopPropagation()}
      >
        <Photo
          slot={photo.slot}
          alt={photo.alt}
          sizes="(min-width: 900px) 896px, 100vw"
          className={
            contain
              ? "card-24 max-h-[80vh] w-full bg-cream object-contain"
              : "card-24 aspect-[4/3] w-full bg-cream object-cover"
          }
        />
        <p className="mt-3 text-center text-sm text-cream">
          {index + 1} / {photos.length}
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
      </div>
    </div>,
    document.body,
  );
}

/** "See it in pictures": round button with circular text that opens a lightbox gallery. */
export function Lightbox() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const photos = GALLERY.map((slot, i) => ({
    slot,
    alt: `Gallery photo ${i + 1} of ${GALLERY.length}`,
  }));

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
        <GalleryDialog
          photos={photos}
          index={index}
          onIndex={setIndex}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
