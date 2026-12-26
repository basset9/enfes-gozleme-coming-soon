import { useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";

import { Photo } from "@/components/enfes/Photo";
import { QUOTE_URL, SITE } from "@/config/site";
import {
  FESTIVALS,
  MORE_EVENTS,
  ROADMAP,
  TOP_LOGOS,
  TRUSTED_COUNT,
  TRUSTED_FIRST_YEAR,
  type TrustedEvent,
} from "@/config/trustedBy";

const TITLE = "Trusted by South Australia’s biggest events | Enfes Gözleme";
const DESCRIPTION = `From the Adelaide Fringe to the Royal Adelaide Show, the Enfes gözleme truck has served ${TRUSTED_COUNT} South Australian events and festivals since ${TRUSTED_FIRST_YEAR}.`;

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: SITE.name, item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Trusted by", item: `${SITE.url}/trusted-by` },
  ],
};

export const Route = createFileRoute("/trusted-by")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/trusted-by` },
      { property: "og:site_name", content: SITE.name },
      { property: "og:locale", content: "en_AU" },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/trusted-by` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbs) }],
  }),
  component: TrustedByPage,
});

/** Group the roadmap by Enfes's first year at each event. */
function byFirstYear(events: TrustedEvent[]) {
  const groups = new Map<number, TrustedEvent[]>();
  for (const e of events) {
    const y = e.years?.[0] ?? 0;
    groups.set(y, [...(groups.get(y) ?? []), e]);
  }
  return [...groups.entries()].sort((a, b) => a[0] - b[0]);
}

function yearsText(e: TrustedEvent) {
  if (e.yearsLabel) return e.yearsLabel;
  if (!e.years?.length) return "";
  if (e.years.length === 1) return String(e.years[0]);
  return `${e.years.slice(0, -1).join(", ")} and ${e.years[e.years.length - 1]}`;
}

function TrustedByPage() {
  const logos = TOP_LOGOS.map((n) => ROADMAP.find((e) => e.name === n)).filter(
    (e): e is TrustedEvent => !!e?.logo,
  );

  return (
    <main id="main-content" className="bg-cream-light text-ink">
      <header className="relative overflow-hidden bg-coral px-6 pb-16 pt-48 text-cream-light md:pb-20 md:pt-52">
        <div className="mx-auto max-w-5xl text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Enfes
          </Link>
          <p className="font-script mt-8 text-3xl text-cream">trusted by</p>
          <h1 className="font-display mt-3 text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[1.04]">
            The road so far
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-cream-light/90">
            Since {TRUSTED_FIRST_YEAR}, the Enfes truck has rolled through {TRUSTED_COUNT} of South Australia’s
            biggest events and festivals. Here’s where it’s been.
          </p>
          <ul className="mx-auto mt-10 flex max-w-xl items-center justify-center gap-3 rounded-3xl bg-cream-light px-4 py-4 sm:gap-6 sm:px-6 sm:py-5 md:gap-10">
            {logos.map((e) => (
              <li key={e.name}>
                <img
                  src={e.logo!.src}
                  width={e.logo!.width}
                  height={e.logo!.height}
                  alt={e.name}
                  className={`h-7 w-auto max-w-[64px] object-contain sm:h-9 sm:max-w-[96px] md:h-11 ${e.logo!.mono ? "brightness-0 opacity-80" : ""}`}
                />
              </li>
            ))}
          </ul>
        </div>
      </header>

      <Roadmap />

      <section aria-labelledby="more-events" className="px-6 pb-8 pt-4 md:pb-12">
        <div className="mx-auto max-w-5xl">
          <h2 id="more-events" className="font-display text-center text-[clamp(1.8rem,3.4vw,2.6rem)]">
            Also on the road
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {MORE_EVENTS.map((e) => (
              <EventCard key={e.name} event={e} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="festivals" className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="font-script text-center text-3xl text-coral">all around the state</p>
          <h2 id="festivals" className="font-display mt-1 text-center text-[clamp(1.8rem,3.4vw,2.6rem)]">
            Festivals we love
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {FESTIVALS.map((e) => (
              <li key={e.name} className="tb-reveal overflow-hidden rounded-3xl border-2 border-ink bg-white">
                <Photo slot={e.photo} alt="" className="aspect-[4/3] w-full object-cover" showLabel={false} />
                <div className="p-4">
                  <h3 lang="en" className="font-display hyphens-auto break-words text-sm leading-snug sm:text-base">{e.name}</h3>
                  <p className="mt-1 flex items-start gap-1 text-xs text-ink/70">
                    <MapPin size={13} aria-hidden="true" className="mt-px shrink-0" />
                    <span>
                      {e.where}
                      {e.when ? ` · ${e.when}` : ""}
                    </span>
                  </p>
                  <p className="mt-2 text-sm text-ink/80">{e.blurb}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm text-ink/60">Photos are from Enfes stalls over the years.</p>
        </div>
      </section>

      <section className="bg-coral px-6 py-16 text-center text-cream-light md:py-20">
        <p className="font-script text-3xl text-cream">your event next?</p>
        <h2 className="font-display mx-auto mt-2 max-w-2xl text-[clamp(1.8rem,3.6vw,2.8rem)] leading-tight">
          Bring the truck that big crowds already trust
        </h2>
        <a href={QUOTE_URL} className="pill mt-8 bg-cream-light text-ink">
          Get a quote <ArrowRight size={18} aria-hidden="true" />
        </a>
      </section>
    </main>
  );
}

/** The roadmap: a road down the page, a truck that drives along it as you scroll, and the events in order. */
function Roadmap() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      el.style.setProperty("--road", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) document.documentElement.classList.add("tb-ready");
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Cards and year stops light up as they reach the middle of the screen.
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) if (en.isIntersecting) en.target.classList.add("is-in");
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    document.querySelectorAll(".tb-reveal, .tb-stop").forEach((n) => io.observe(n));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      document.documentElement.classList.remove("tb-ready");
    };
  }, []);

  const groups = byFirstYear(ROADMAP);

  return (
    <section aria-labelledby="roadmap" className="px-6 py-16 md:py-24">
      <h2 id="roadmap" className="sr-only">
        Enfes events by year
      </h2>
      <div ref={ref} className="tb-road relative mx-auto max-w-5xl">
        {/* The road, the part already driven, and the truck with its headlight. */}
        <div aria-hidden="true" className="tb-track">
          <div className="tb-track-done" />
          <div className="tb-truck">
            <Truck />
          </div>
        </div>
        <ol className="relative">
          {groups.map(([year, events]) => (
            <li key={year}>
              <div className="tb-stop">
                <span className="font-display">{year}</span>
              </div>
              <ul className="space-y-10 pb-14 pt-6 md:space-y-4">
                {events.map((e, i) => (
                  <li key={e.name} className="tb-item" data-side={i % 2 ? "right" : "left"}>
                    <EventCard event={e} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function EventCard({ event: e }: { event: TrustedEvent }) {
  return (
    <article className="tb-reveal overflow-hidden rounded-3xl border-2 border-ink bg-white shadow-[6px_6px_0_var(--ink)]">
      <Photo slot={e.photo} alt="" className="aspect-[16/10] w-full object-cover" showLabel={false} />
      <div className="p-5 md:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl leading-snug md:text-2xl">{e.name}</h3>
          {e.logo && (
            <img
              src={e.logo.src}
              width={e.logo.width}
              height={e.logo.height}
              alt=""
              loading="lazy"
              className={`h-9 w-auto max-w-[84px] shrink-0 object-contain ${e.logo.mono ? "brightness-0 opacity-80" : ""}`}
            />
          )}
        </div>
        <p className="mt-2 flex items-start gap-1.5 text-sm text-ink/70">
          <MapPin size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
          <span>
            {e.where}
            {e.when ? ` · ${e.when}` : ""}
          </span>
        </p>
        <p className="mt-3 text-[0.97rem] leading-relaxed text-ink/85">{e.blurb}</p>
        {yearsText(e) && (
          <p className="mt-4 inline-block rounded-full bg-cream px-3 py-1 text-sm font-semibold text-ink">
            Enfes was there: {yearsText(e)}
          </p>
        )}
      </div>
    </article>
  );
}

/** A small side-on food truck, drawn facing down the road. */
function Truck() {
  return (
    <svg viewBox="0 0 64 40" width="64" height="40" role="presentation">
      <rect x="2" y="6" width="40" height="24" rx="4" fill="var(--coral)" stroke="var(--ink)" strokeWidth="2.5" />
      <rect x="8" y="11" width="22" height="9" rx="2" fill="var(--cream-light)" stroke="var(--ink)" strokeWidth="2" />
      <path d="M8 11h22l-2 -4H10z" fill="var(--ink)" />
      <path d="M42 12h10l8 9v9H42z" fill="var(--cream)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M45 15h6l5 6h-11z" fill="var(--cream-light)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="14" cy="31" r="5" fill="var(--ink)" />
      <circle cx="14" cy="31" r="2" fill="var(--cream-light)" />
      <circle cx="50" cy="31" r="5" fill="var(--ink)" />
      <circle cx="50" cy="31" r="2" fill="var(--cream-light)" />
      <circle cx="61" cy="25" r="1.6" fill="#ffd36b" className="tb-headlight" />
    </svg>
  );
}
