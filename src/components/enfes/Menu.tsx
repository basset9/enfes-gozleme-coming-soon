import { useState } from "react";
import { ChevronRight, Minus, Plus } from "lucide-react";

import { MENU_SECTION } from "@/config/content";
import { MENU, MENU_KEY, type MenuTab } from "@/config/menu";
import { cn } from "@/lib/utils";

import { BigWord } from "./BigWord";
import { GozlemeSplit } from "./GozlemeSplit";
import { Heading } from "./Heading";
import { Lightbox, OPEN_GALLERY } from "./Lightbox";

const THEME: Record<MenuTab["theme"], { panel: string; text: string; sub: string; badge: string }> =
  {
    dark: {
      panel: "bg-ink",
      text: "text-white",
      sub: "text-cream/80",
      badge: "bg-coral text-white",
    },
    coral: {
      panel: "bg-coral",
      text: "text-white",
      sub: "text-white/85",
      badge: "bg-ink text-cream",
    },
    cream: {
      panel: "bg-cream",
      text: "text-ink",
      sub: "text-ink/75",
      badge: "bg-coral text-white",
    },
  };

function Items({ tab }: { tab: MenuTab }) {
  const t = THEME[tab.theme];
  return (
    <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {tab.items.map((item) => (
        <li key={item.name}>
          <p className={cn("flex flex-wrap items-center gap-2 text-lg font-bold", t.text)}>
            {item.name}
            {item.badges?.map((b) => (
              <span
                key={b}
                className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", t.badge)}
                title={b === "V" ? "Vegetarian" : "Vegan"}
              >
                {b}
              </span>
            ))}
          </p>
          {item.description && (
            <p className={cn("mt-1 text-sm leading-relaxed", t.sub)}>{item.description}</p>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Desktop: tall vertical tabs that expand sideways. Mobile: a vertical accordion. */
function MenuTabs() {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Desktop */}
      <div className="hidden h-[560px] gap-3 md:flex" role="tablist" aria-label="Menu">
        {MENU.map((tab, i) => {
          const t = THEME[tab.theme];
          const open = i === active;
          return (
            <div
              key={tab.id}
              className={cn(
                "card-24 relative flex transition-[flex-grow,flex-basis] duration-500 ease-out",
                t.panel,
                open ? "flex-grow basis-0" : "w-24 flex-none",
              )}
              style={open ? { flexGrow: 1 } : undefined}
            >
              <button
                type="button"
                role="tab"
                id={`menu-tab-${tab.id}`}
                aria-selected={open}
                aria-controls={`menu-panel-${tab.id}`}
                onClick={() => setActive(i)}
                className={cn(
                  "flex w-24 flex-none flex-col items-center justify-between py-6",
                  t.text,
                )}
              >
                <span className="font-display text-2xl">{tab.number}</span>
                <span className="font-display text-3xl [writing-mode:vertical-rl] rotate-180">
                  {tab.title}
                </span>
              </button>
              <div
                id={`menu-panel-${tab.id}`}
                role="tabpanel"
                aria-labelledby={`menu-tab-${tab.id}`}
                hidden={!open}
                className="min-w-0 flex-1 overflow-y-auto py-8 pr-8"
              >
                <h3 className={cn("font-display mb-6 text-4xl", t.text)}>{tab.title}</h3>
                <Items tab={tab} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile */}
      <div className="flex flex-col gap-3 md:hidden">
        {MENU.map((tab, i) => {
          const t = THEME[tab.theme];
          const open = i === active;
          return (
            <div key={tab.id} className={cn("card-24", t.panel)}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`menu-m-${tab.id}`}
                onClick={() => setActive(open ? -1 : i)}
                className={cn("flex w-full items-center justify-between px-5 py-4", t.text)}
              >
                <span className="font-display text-2xl">
                  {tab.number} {tab.title}
                </span>
                {open ? <Minus size={22} /> : <Plus size={22} />}
              </button>
              {open && (
                <div id={`menu-m-${tab.id}`} className="px-5 pb-6">
                  <Items tab={tab} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

function HandArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 80"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="M8 10 C40 6 80 20 96 58" />
      <path d="M80 50 L97 60 L104 40" />
    </svg>
  );
}

export { HandArrow };

export function Menu() {
  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="relative overflow-hidden bg-cream-light pt-20 md:pt-28"
    >
      <BigWord
        word="MENU"
        className="top-6"
        color="color-mix(in oklch, var(--cream) 70%, transparent)"
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <Heading id="menu-heading" kicker={MENU_SECTION.kicker} text={MENU_SECTION.heading} />
        <div data-reveal className="mx-auto mt-6 flex max-w-xl items-start justify-center gap-3">
          <p className="text-center text-lg text-ink/80">{MENU_SECTION.intro}</p>
          <HandArrow className="mt-2 hidden h-14 w-20 flex-none text-coral md:block" />
        </div>
      </div>

      <GozlemeSplit />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 md:pb-28">
        <div
          data-reveal
          className="mb-8 flex flex-col items-center justify-center gap-3 md:flex-row md:gap-6"
        >
          <p className="font-display text-5xl text-coral md:text-6xl">Menu</p>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_GALLERY))}
            className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-ink hover:text-coral"
          >
            <span className="nudge-arrows flex text-coral" aria-hidden="true">
              <ChevronRight size={20} strokeWidth={3} />
              <ChevronRight size={20} strokeWidth={3} className="-ml-3" />
              <ChevronRight size={20} strokeWidth={3} className="-ml-3" />
            </span>
            See it in pictures
          </button>
        </div>
        <div data-reveal>
          <MenuTabs />
        </div>
        <p data-reveal className="mt-6 text-center text-sm font-semibold text-ink/70">
          {MENU_KEY}
        </p>
        <div data-reveal className="mt-12 flex justify-center">
          <Lightbox />
        </div>
      </div>
    </section>
  );
}
