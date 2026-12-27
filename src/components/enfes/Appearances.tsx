import { PAST_EVENTS, PRESS_LOGOS, type PastEvent } from "@/config/pastEvents";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { TRUSTED_COUNT } from "@/config/trustedBy";
import reporterPhoto from "@/assets/media/enfes-festival-interview.webp.asset.json";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

function ReporterPhoto({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pinned = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  useEffect(() => () => cancelClose(), []);
  const leave = () => {
    cancelClose();
    if (!pinned.current) closeTimer.current = setTimeout(() => setOpen(false), 180);
  };
  const changeOpen = (value: boolean) => {
    cancelClose();
    pinned.current = value;
    setOpen(value);
  };
  return (
    <Popover open={open} onOpenChange={changeOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="See Mert with the 7NEWS reporter"
          onPointerEnter={(event) => {
            if (event.pointerType !== "mouse") return;
            cancelClose();
            setOpen(true);
          }}
          onPointerLeave={leave}
          onClick={(event) => {
            event.preventDefault();
            changeOpen(true);
          }}
          className="flex h-full max-w-full cursor-pointer items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          {children}
        </button>
      </PopoverTrigger>
      <PopoverContent
        aria-label="Mert with the 7NEWS reporter"
        sideOffset={8}
        onOpenAutoFocus={(event) => event.preventDefault()}
        onPointerEnter={cancelClose}
        onPointerLeave={leave}
        className="z-[95] w-[min(340px,calc(100vw-32px))] rounded-3xl border-2 border-ink bg-cream p-3 text-ink shadow-[5px_5px_0_var(--coral)]"
      >
        <figure>
          <img src={reporterPhoto.url} alt="Mert beside a reporter holding a 7NEWS microphone at the Enfes stall" width={768} height={768} className="aspect-square w-full rounded-2xl object-cover" />
          <figcaption className="px-2 pb-1 pt-3 text-center font-display text-lg">Mert with the 7NEWS reporter</figcaption>
        </figure>
        <button type="button" aria-label="Close reporter photo" onClick={() => changeOpen(false)} className="round-btn absolute right-5 top-5 h-9 w-9 bg-cream text-ink"><X size={18} /></button>
      </PopoverContent>
    </Popover>
  );
}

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
        {press && item.name === "7NEWS" ? (
          <ReporterPhoto>{visual}</ReporterPhoto>
        ) : item.href ? (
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
    <section aria-labelledby="trusted-by" className="bg-cream-light px-6 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 id="trusted-by" className="font-display text-center text-3xl text-ink md:text-4xl">
          Trusted by
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 md:grid-cols-4 md:gap-x-12">
          {PAST_EVENTS.map((item) => (
            <Appearance key={item.name} item={item} />
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link to="/trusted-by" className="pill bg-ink text-cream-light">
            Read more: all {TRUSTED_COUNT} events <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
