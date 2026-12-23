import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

import { cn } from "@/lib/utils";
import { photoMedia } from "@/config/media";

type PhotoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  /** File name in /public/images, e.g. "griddle.jpg". */
  slot: string;
  /** Show the slot name on the placeholder (handy until the real photos are in). */
  showLabel?: boolean;
};

/**
 * A photo slot. Loads /images/<slot>. Until that file is uploaded it shows a striped
 * placeholder with the slot name, so the layout can be checked before the photos arrive.
 */
export function Photo({ slot, className, alt = "", showLabel = true, ...rest }: PhotoProps) {
  const [missing, setMissing] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const media = photoMedia(slot);

  // The server-rendered <img> can fail before React hydrates, so its onError never
  // reaches us. Check once on mount and switch to the placeholder if it already failed.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setMissing(true);
  }, [slot]);

  if (missing) {
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        className={cn("photo-slot flex items-center justify-center", className)}
      >
        {showLabel && (
          <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-ink">
            {slot}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      {...media}
      sizes="(max-width: 767px) 100vw, 50vw"
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setMissing(true)}
      className={className}
      {...rest}
    />
  );
}
