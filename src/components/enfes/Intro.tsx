import { INTRO } from "@/config/content";

import { BigWord } from "./BigWord";
import { Heading } from "./Heading";
import { Photo } from "./Photo";

export function Intro() {
  return (
    <section
      id="intro"
      aria-labelledby="intro-heading"
      className="relative overflow-hidden bg-cream-light py-20 md:py-28"
    >
      <BigWord
        word="STORY"
        className="top-6"
        color="color-mix(in oklch, var(--cream) 70%, transparent)"
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <Heading id="intro-heading" kicker={INTRO.kicker} text={INTRO.heading} />
        <ul data-stagger className="mt-14 grid gap-6 sm:grid-cols-3">
          {INTRO.cards.map((card, i) => (
            <li
              key={card.title}
              className={`card-24 bg-cream ${i === 1 ? "sm:translate-y-8" : ""}`}
            >
              <Photo
                slot={card.image}
                alt={card.title}
                className="aspect-[4/5] w-full object-cover"
              />
              <p className="font-display border-t-2 border-ink bg-white px-5 py-4 text-xl text-ink">
                {card.title}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
