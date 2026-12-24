import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { CATERING_SPLIT } from "@/config/catering";
import { QUOTE_URL } from "@/config/site";

import { DoodleField } from "./Doodle";
import { Drip } from "./Drip";
import { Heading } from "./Heading";
import { Photo } from "./Photo";

export function CateringSplit() {
  const photos = CATERING_SPLIT.photos;
  const [index, setIndex] = useState(0);
  // Only download the photo on show and the next one, not all four at once.
  const [ready, setReady] = useState(() => new Set([0, 1 % photos.length]));
  const go = (d: number) => {
    const next = (index + d + photos.length) % photos.length;
    setIndex(next);
    setReady((r) => new Set([...r, next, (next + 1) % photos.length]));
  };

  return (
    <>
      <section aria-labelledby="catering-split-heading" className="grid bg-ink md:grid-cols-2">
        <div
          className="relative min-h-[420px] overflow-hidden bg-cream md:min-h-[600px]"
          aria-roledescription="carousel"
        >
          {photos.map((p, i) => (
            <div
              key={p}
              className="absolute inset-0 transition-opacity duration-700"
              style={{ opacity: i === index ? 1 : 0 }}
              aria-hidden={i !== index}
            >
              {ready.has(i) && (
                <Photo
                  slot={p}
                  alt={`Catering photo ${i + 1} of ${photos.length}`}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          ))}
          <div className="absolute bottom-5 left-5 flex gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="round-btn h-12 w-12 bg-cream text-ink"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="round-btn h-12 w-12 bg-cream text-ink"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        <div className="relative flex items-center overflow-hidden px-6 py-20 text-white md:px-14 md:py-28">
          <DoodleField
            className="text-cream/25"
            items={[
              { name: "gozleme", className: "right-8 top-10 h-24 w-24", speed: 0.5, rotate: 15 },
              {
                name: "rollingPin",
                className: "bottom-8 right-1/3 h-20 w-20",
                speed: 0.3,
                rotate: -30,
              },
              { name: "lemon", className: "left-4 top-1/3 h-14 w-14", speed: 0.7 },
            ]}
          />
          <div className="relative max-w-lg">
            <Heading
              id="catering-split-heading"
              kicker={CATERING_SPLIT.kicker}
              text={CATERING_SPLIT.heading}
              tone="light"
              align="left"
              highlight="coral"
            />
            <p data-reveal className="mt-6 text-base leading-relaxed text-cream md:text-lg">
              {CATERING_SPLIT.text}
            </p>
            <a data-reveal href={QUOTE_URL} className="pill mt-8 bg-coral text-white">
              {CATERING_SPLIT.button}
            </a>
            <p data-reveal className="mt-5 text-sm text-cream">
              <a href="/catering" className="font-semibold underline underline-offset-4">
                See all our catering
              </a>{" "}
              for parties, weddings, food truck hire and corporate events.
            </p>
          </div>
        </div>
      </section>
      <Drip from="var(--ink)" to="var(--cream-light)" />
    </>
  );
}
