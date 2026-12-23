import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { PAST_EVENTS } from "@/config/pastEvents";

export function StoryRegularLogos() {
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
    <section aria-label="Regular appearances" className="mt-7 min-w-0 rounded-2xl border border-cream/40 py-3">
      <div className="mb-3 flex items-center justify-between px-4">
        <h2 className="text-xs font-semibold uppercase tracking-[0.16em]">Regular at</h2>
        {!reduced && <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play regular logos" : "Pause regular logos"} className="flex h-8 w-8 items-center justify-center rounded-full border border-cream/50 bg-cream text-ink">{paused ? <Play size={14} /> : <Pause size={14} />}</button>}
      </div>
      <div className={reduced ? "overflow-x-auto" : "overflow-hidden"}>
        <div className="marquee" style={{ animationDuration: "45s", animationPlayState: paused ? "paused" : "running" }}>
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center">
              {PAST_EVENTS.filter((event) => !event.catering && event.logo).map((event) => (
                <li key={event.name} className="flex w-28 shrink-0 items-center justify-center px-4">
                  <img src={event.logo?.src} alt={copy === 0 ? event.name : ""} width={event.logo?.width} height={event.logo?.height} loading="lazy" className="h-10 max-w-full object-contain brightness-0" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}