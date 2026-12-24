import { PAST_EVENTS, PRESS_LOGOS, type PastEvent } from "@/config/pastEvents";

/** Every "As seen at" logo gets the same visual weight: a wide logo is shorter, a tall one taller. */
const PRESS_AREA = 5600;

function Appearance({ item, press = false }: { item: PastEvent; press?: boolean }) {
  const pressHeight = item.logo
    ? Math.round(Math.sqrt((PRESS_AREA * item.logo.height) / item.logo.width))
    : 0;
  const visual = item.logo ? (
    <img
      src={item.logo.src}
      alt={item.name}
      width={item.logo.width}
      height={item.logo.height}
      loading="lazy"
      style={press ? { height: pressHeight } : undefined}
      className={`${press ? "" : "max-h-16 "}w-auto max-w-full object-contain ${["Gluttony", "Harvest Rock", "Spin-Off", "Royal Adelaide Show"].includes(item.name) ? "brightness-0 opacity-80" : ""}`}
    />
  ) : (
    <span className="font-display text-xl leading-tight text-ink">{item.name}</span>
  );
  return (
    <li className="flex min-w-0 flex-col items-center gap-3 text-center">
      <div className="flex h-20 w-full items-center justify-center">
        {item.href ? (
          <a href={item.href} target="_blank" rel="noopener noreferrer" className="flex h-full max-w-full items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
            {visual}
          </a>
        ) : visual}
      </div>
      {(item.years || item.catering) && (
        <span className="whitespace-nowrap rounded-full bg-cream px-3 py-1 text-xs font-medium text-ink/70">
          {item.catering ? "Catering" : item.years}
        </span>
      )}
    </li>
  );
}

export function PressAppearances() {
  return (
    <section aria-labelledby="as-seen-at" className="bg-cream-light px-6 pb-12 pt-5">
      <h2 id="as-seen-at" className="font-display text-center text-lg text-ink/60">
        As seen at
      </h2>
      <ul className="mx-auto mt-5 grid max-w-xl grid-cols-3 items-center gap-6 md:gap-10">
        {PRESS_LOGOS.map((item) => (
          <Appearance key={item.name} item={item} press />
        ))}
      </ul>
    </section>
  );
}

export function RegularAppearances() {
  return (
    <section aria-labelledby="regular-at" className="bg-cream-light px-6 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 id="regular-at" className="font-display text-center text-3xl text-ink md:text-4xl">
          Regular at
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 md:grid-cols-4 md:gap-x-12">
          {PAST_EVENTS.map((item) => (
            <Appearance key={item.name} item={item} />
          ))}
        </ul>
      </div>
    </section>
  );
}
