import { useEffect, useState } from "react";
import { Pause, Play, Quote } from "lucide-react";

import { REVIEWS } from "@/config/reviews";
import { SITE } from "@/config/site";

import { BigWord } from "./BigWord";
import { Heading } from "./Heading";

export function Reviews() {
  const [paused, setPaused] = useState(true);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { setReduced(preference.matches); setPaused(preference.matches); };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative overflow-hidden bg-cream-light py-20 md:py-28"
    >
      <BigWord
        word="REVIEWS"
        className="top-6"
        color="color-mix(in oklch, var(--cream) 70%, transparent)"
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <Heading id="reviews-heading" kicker="reviews" text="HAPPY CUSTOMERS" />
        <div className="mt-7 flex items-center justify-center gap-4">
          <p className="text-sm font-medium text-ink/70">Kind words from Google reviews</p>
          {!reduced && <button type="button" onClick={() => setPaused((value) => !value)} className="flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-4 py-2 text-sm font-semibold text-ink" aria-label={paused ? "Play reviews" : "Pause reviews"}>{paused ? <Play size={16} /> : <Pause size={16} />}{paused ? "Play" : "Pause"}</button>}
        </div>
      </div>
      <div className={`mt-10 px-6 py-2 ${reduced ? "overflow-x-auto" : "overflow-hidden"}`}>
        <div className="marquee" style={{ animationDuration: "65s", animationPlayState: paused ? "paused" : "running" }}>
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-stretch">
              {REVIEWS.map((review) => (
                <figure key={review.name} className="card-24 mr-6 flex w-[min(82vw,380px)] shrink-0 flex-col bg-coral p-6 text-cream-light">
                  <div className="flex items-center justify-between"><Quote size={28} className="text-cream" aria-hidden="true" /><span className="text-xs font-semibold uppercase tracking-widest">Google review</span></div>
                  <blockquote className="mt-5 grow whitespace-pre-line text-base leading-relaxed">“{review.quote}”</blockquote>
                  <figcaption className="font-script mt-6 border-t border-cream/40 pt-4 text-3xl text-cream">{review.name}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="relative mx-auto max-w-6xl px-6">
        <div data-reveal className="mt-10 flex flex-col items-center gap-5 text-center">
          <a href={SITE.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="font-display text-2xl text-ink underline-offset-4 hover:underline md:text-3xl">
            Ate with us? Leave us a review
          </a>
          {SITE.googleReviewUrl.startsWith("https://") && <a
            href={SITE.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill bg-coral text-white"
          >
            Review us on Google
          </a>}
        </div>
      </div>
    </section>
  );
}
