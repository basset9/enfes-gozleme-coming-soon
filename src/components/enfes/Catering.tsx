import { Flame, Leaf, ShieldCheck, Truck } from "lucide-react";

import { CATERING_CARDS, CATERING_POINTS } from "@/config/catering";
import { CATERING_SECTION } from "@/config/content";
import { QUOTE_URL } from "@/config/site";

import { BigWord } from "./BigWord";
import { Drip } from "./Drip";
import { Heading } from "./Heading";
import { HandArrow } from "./Menu";
import { Photo } from "./Photo";
import { SacScene } from "./SacScene";

const ICONS = { truck: Truck, shield: ShieldCheck, leaf: Leaf, flame: Flame };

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
              <li key={card.title} className="card-24 flex flex-col bg-cream text-ink">
                <Photo
                  slot={card.image}
                  alt={card.title}
                  className="aspect-[16/10] w-full border-b-2 border-ink object-cover"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-3xl">{card.title}</h3>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-ink/80">{card.text}</p>
                  <a href={QUOTE_URL} className="pill mt-6 self-start bg-coral text-white">
                    Get a quote
                  </a>
                </div>
              </li>
            ))}
          </ul>

          <ul data-stagger className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {CATERING_POINTS.map((p) => {
              const Icon = ICONS[p.icon];
              return (
                <li key={p.label} className="flex flex-col items-center gap-3 text-center">
                  <span className="round-btn h-14 w-14 bg-cream text-ink">
                    <Icon size={24} />
                  </span>
                  <span className="text-sm font-bold uppercase tracking-wide">{p.label}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <SacScene />
      </section>
      <Drip from="var(--coral)" to="var(--cream-light)" flip />
    </>
  );
}
