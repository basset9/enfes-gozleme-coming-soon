import { Star } from "lucide-react";

import { REVIEW_PHOTOS, REVIEWS } from "@/config/reviews";
import { SITE } from "@/config/site";

import { BigWord } from "./BigWord";
import { Heading } from "./Heading";
import { Photo } from "./Photo";

type Tile = { kind: "review"; i: number } | { kind: "photo"; slot: string };

export function Reviews() {
  // Mix a photo in after every second review.
  const tiles: Tile[] = [];
  let photo = 0;
  REVIEWS.forEach((_, i) => {
    tiles.push({ kind: "review", i });
    if (i % 2 === 1 && photo < REVIEW_PHOTOS.length) tiles.push({ kind: "photo", slot: REVIEW_PHOTOS[photo++] });
  });

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="relative overflow-hidden bg-cream-light py-20 md:py-28">
      <BigWord word="REVIEWS" className="top-6" color="color-mix(in oklch, var(--cream) 70%, transparent)" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Heading id="reviews-heading" kicker="reviews" text="HAPPY CUSTOMERS" />
        <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {tiles.map((t, idx) =>
            t.kind === "review" ? (
              <figure key={idx} data-reveal className="card-24 mb-6 break-inside-avoid bg-coral p-6 text-white">
                <div className="flex gap-1 text-cream" aria-label={`${REVIEWS[t.i].stars} out of 5 stars`}>
                  {Array.from({ length: REVIEWS[t.i].stars }, (_, s) => (
                    <Star key={s} size={18} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 text-lg font-medium leading-relaxed">“{REVIEWS[t.i].quote}”</blockquote>
                <figcaption className="font-script mt-4 text-2xl text-cream">{REVIEWS[t.i].name}</figcaption>
              </figure>
            ) : (
              <div key={idx} data-reveal className="card-24 mb-6 break-inside-avoid bg-cream">
                <Photo slot={t.slot} alt="Enfes gözleme" className="aspect-[4/5] w-full object-cover" />
              </div>
            ),
          )}
        </div>
        <div data-reveal className="mt-10 flex flex-col items-center gap-5 text-center">
          <p className="font-display text-2xl text-ink md:text-3xl">Ate with us? Leave us a review</p>
          <a href={SITE.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="pill bg-coral text-white">
            Review us on Google
          </a>
        </div>
      </div>
    </section>
  );
}
