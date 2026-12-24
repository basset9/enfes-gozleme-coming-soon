import { useCallback, useEffect, useState } from "react";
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
  if (!photo) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/90 p-4"
      onClick={onClose}
    >
      <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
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
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="round-btn absolute -top-5 right-0 h-11 w-11 bg-coral text-white"
        >
          <X size={20} />
        </button>
      </div>
    </div>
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
