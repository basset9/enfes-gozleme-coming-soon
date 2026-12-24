import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Truck } from "lucide-react";

import { CATERING_CARDS } from "@/config/catering";
import { CATERING_SECTION } from "@/config/content";
import { QUOTE_URL } from "@/config/site";

import { BigWord } from "./BigWord";
import { Drip } from "./Drip";
import { Heading } from "./Heading";
import { HandArrow } from "./Menu";
import { Photo } from "./Photo";
import { SacScene } from "./SacScene";

function FoodCard({ card }: { card: (typeof CATERING_CARDS)[number] }) {
  const [index, setIndex] = useState(0);
  const photo = card.photos[index];
  const go = (direction: number) =>
    setIndex((current) => (current + direction + card.photos.length) % card.photos.length);

  return (
    <li className="card-24 flex min-w-0 flex-col bg-cream text-ink">
      {photo ? (
        <div className="relative border-b-2 border-ink" role="region" aria-label={`${card.title} photos`} aria-roledescription="carousel">
          <Photo key={photo.slot} slot={photo.slot} alt={photo.alt} sizes="(min-width: 768px) 560px, 100vw" className="aspect-[16/10] w-full object-cover" />
          {card.photos.length > 1 && (
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
              <button type="button" aria-label={`Previous ${card.title} photo`} onClick={() => go(-1)} className="round-btn h-11 w-11 bg-cream text-ink">
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <span aria-live="polite" aria-atomic="true" className="rounded-full border-2 border-ink bg-cream px-4 py-2 text-sm font-semibold">{index + 1} / {card.photos.length}</span>
              <button type="button" aria-label={`Next ${card.title} photo`} onClick={() => go(1)} className="round-btn h-11 w-11 bg-cream text-ink">
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex aspect-[16/10] flex-col items-center justify-center gap-4 border-b-2 border-ink bg-ink px-6 text-cream">
          <Truck size={56} strokeWidth={1.5} aria-hidden="true" />
          <p className="font-display text-4xl">A.B. Kebab</p>
          <p className="font-script text-2xl text-sun">Bring the crowd. We’ll bring the food.</p>
        </div>
      )}
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-coral-dark">{card.label}</p>
        <h3 className="font-display mt-3 text-4xl">{card.title}</h3>
        <p className="mt-4 flex-1 text-base leading-relaxed text-ink/80">{card.text}</p>
        <Link to={card.path} className="mt-6 inline-flex min-h-11 items-center gap-2 self-start font-semibold underline decoration-coral underline-offset-4">
          {card.linkText} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </li>
  );
}

export function Catering() {
  return (
    <>
      <section
        id="catering"
        aria-labelledby="catering-heading"
        className="relative overflow-hidden bg-coral pt-20 text-white md:pt-28"
      >
        <BigWord
          word="CATERING"
          className="top-6"
          color="color-mix(in oklch, white 14%, transparent)"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="relative">
            <Heading
              id="catering-heading"
              kicker={CATERING_SECTION.kicker}
              text={CATERING_SECTION.heading}
              tone="light"
              kickerTone="cream"
              highlight="sun"
            />
            <HandArrow className="absolute -bottom-10 right-[8%] hidden h-16 w-24 rotate-12 text-cream md:block" />
          </div>

          <ul data-stagger className="mt-16 grid gap-8 md:grid-cols-2">
            {CATERING_CARDS.map((card) => (
              <FoodCard key={card.title} card={card} />
            ))}
          </ul>
          <div className="mt-12 flex flex-col items-center gap-6 rounded-3xl border-2 border-cream/50 px-6 py-8 text-center md:flex-row md:justify-between md:px-8 md:text-left">
            <div>
              <h3 className="font-display text-3xl text-cream">Your party. Our kitchen.</h3>
              <p className="mt-2 max-w-lg leading-relaxed text-cream">Tell us who’s coming and where to park. We’ll take care of the food.</p>
            </div>
            <div className="flex shrink-0 flex-col items-center gap-3">
              <a href={QUOTE_URL} className="pill bg-cream text-ink">Tell us about your party <ArrowRight size={18} aria-hidden="true" /></a>
              <Link to="/catering/food-truck-hire-adelaide" className="inline-flex min-h-11 items-center gap-2 font-semibold text-cream underline underline-offset-4"><Truck size={18} aria-hidden="true" /> Hire the truck</Link>
            </div>
          </div>
        </div>

        <SacScene />
      </section>
      <Drip from="var(--coral)" to="var(--cream-light)" flip />
    </>
  );
}
