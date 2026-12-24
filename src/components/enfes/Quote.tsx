import { Mail, Phone } from "lucide-react";

import { QUOTE_SECTION } from "@/config/content";
import { QUOTE_URL, SITE } from "@/config/site";

import { DoodleField } from "./Doodle";
import { Drip } from "./Drip";
import { Photo } from "./Photo";

function Starburst({ label }: { label: string }) {
  const points = 18;
  const d = Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 ? 40 : 50;
    const a = (Math.PI * i) / points;
    return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return (
    <div
      className="spin-slower absolute -right-8 -top-10 h-28 w-28 md:h-32 md:w-32"
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <polygon
          points={d}
          fill="var(--sun)"
          stroke="var(--ink)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-script absolute inset-0 flex -rotate-12 items-center justify-center text-center text-2xl leading-none text-ink">
        {label}
      </span>
    </div>
  );
}

export function Quote() {
  return (
    <>
      <section
        id="quote"
        aria-labelledby="quote-heading"
        className="relative overflow-hidden bg-coral pb-20 pt-24 text-white md:pb-28"
      >
        <DoodleField
          className="text-white/70"
          items={[
            { name: "gozleme", className: "left-[4%] top-4 h-16 w-16", speed: 0.2, rotate: -10 },
            { name: "rollingPin", className: "left-[24%] top-2 h-16 w-16", speed: 0.3, rotate: 20 },
            { name: "tea", className: "left-[46%] top-5 h-14 w-14", speed: 0.2 },
            { name: "lemon", className: "left-[66%] top-3 h-12 w-12", speed: 0.4 },
            { name: "spinach", className: "left-[86%] top-4 h-14 w-14", speed: 0.3, rotate: 30 },
          ]}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
          <div data-reveal>
            <Photo
              slot={QUOTE_SECTION.photo}
              alt="The Enfes Gözleme stall sign: Turkish street food"
              sizes="(min-width: 768px) 448px, 100vw"
              className="mx-auto aspect-square w-full max-w-md rounded-3xl object-cover drop-shadow-2xl"
            />
            <h2 id="quote-heading" className="font-display mt-6 text-5xl md:text-6xl">
              {QUOTE_SECTION.heading}
            </h2>
            <ul className="mt-6 flex flex-col gap-3 text-lg font-semibold">
              <li>
                <a href={SITE.phoneHref} className="inline-flex items-center gap-3 hover:underline">
                  <span className="round-btn h-10 w-10 bg-cream text-ink">
                    <Phone size={18} />
                  </span>
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-3 hover:underline"
                >
                  <span className="round-btn h-10 w-10 bg-cream text-ink">
                    <Mail size={18} />
                  </span>
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
          <div data-reveal className="relative">
            <div className="hard-shadow-lg relative rounded-[28px] border-[3px] border-ink bg-cream p-8 text-ink md:p-12">
              <Starburst label={QUOTE_SECTION.sticker} />
              <p className="font-script text-3xl text-coral">quote</p>
              <p className="font-display mt-2 text-4xl">Get a quote</p>
              <p className="mt-5 text-lg leading-relaxed">{QUOTE_SECTION.intro}</p>
              <a href={QUOTE_URL} className="pill mt-8 w-full bg-ink py-5 text-lg text-cream">
                Get a quote
              </a>
            </div>
          </div>
        </div>
      </section>
      <Drip from="var(--coral)" to="var(--ink)" flip />
    </>
  );
}
