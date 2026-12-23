import { useState } from "react";
import { Minus, Plus } from "lucide-react";

import { FAQS } from "@/config/faq";

import { BigWord } from "./BigWord";
import { Heading } from "./Heading";
import { HandArrow } from "./Menu";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-cream py-20 md:py-28"
    >
      <BigWord word="FAQ" className="top-6" color="color-mix(in oklch, white 35%, transparent)" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Heading
          id="faq-heading"
          kicker="faqs"
          text={"YOU HAVE QUESTIONS\nWE HAVE ANSWERS"}
          highlight="coral"
        />
        <ul className="mt-14 grid items-start gap-5 md:grid-cols-2">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} data-reveal className="card-24 bg-white">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="text-lg font-bold text-ink">{f.q}</span>
                  <span
                    className="round-btn h-10 w-10 flex-none bg-coral text-white"
                    aria-hidden="true"
                  >
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                <div
                  id={`faq-${i}`}
                  hidden={!isOpen}
                  className="px-5 pb-5 text-base leading-relaxed text-ink/80"
                >
                  <p>{f.a}</p>
                  {f.link && (
                    <a href={f.link.href} className="pill mt-4 bg-coral text-white">
                      {f.link.label}
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <div data-reveal className="mt-16 flex flex-col items-center gap-2">
          <p className="font-display text-3xl text-ink md:text-5xl">Still have questions?</p>
          <HandArrow className="h-16 w-24 rotate-[100deg] text-coral" />
        </div>
      </div>
    </section>
  );
}
