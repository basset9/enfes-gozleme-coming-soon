import { useEffect, useMemo, useState } from "react";
import { CalendarPlus, ChevronLeft, ChevronRight, Share2 } from "lucide-react";

import { EVENT_PHOTOS, EVENTS_SECTION } from "@/config/content";
import { EVENTS, type EventStop } from "@/config/events";
import { PAST_EVENTS, PRESS, type PastEvent } from "@/config/pastEvents";
import { EVENTS_FEED_URL, QUOTE_URL, SITE } from "@/config/site";

import { BigWord } from "./BigWord";
import { Heading } from "./Heading";
import { Photo } from "./Photo";

const PAGE = 6;

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function formatDates(e: EventStop) {
  const opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" };
  const s = new Date(`${e.start}T00:00:00`);
  const en = new Date(`${e.end}T00:00:00`);
  const sTxt = s.toLocaleDateString("en-AU", opts);
  if (e.start === e.end) return `${sTxt} ${s.getFullYear()}`;
  return `${sTxt} to ${en.toLocaleDateString("en-AU", opts)} ${en.getFullYear()}`;
}

/** All-day calendar file for the stop's date range. */
function icsFor(e: EventStop) {
  const d = (iso: string) => iso.replaceAll("-", "");
  const endNext = new Date(`${e.end}T00:00:00`);
  endNext.setDate(endNext.getDate() + 1);
  const endIso = `${endNext.getFullYear()}${String(endNext.getMonth() + 1).padStart(2, "0")}${String(endNext.getDate()).padStart(2, "0")}`;
  const esc = (t: string) => t.replace(/[,;\\]/g, (m) => `\\${m}`);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Enfes Gozleme//Next stops//EN",
    "BEGIN:VEVENT",
    `UID:${e.id}@enfes.com.au`,
    `DTSTART;VALUE=DATE:${d(e.start)}`,
    `DTEND;VALUE=DATE:${endIso}`,
    `SUMMARY:${esc(`Enfes Gözleme at ${e.name}`)}`,
    `LOCATION:${esc([e.venue, e.suburb].filter(Boolean).join(", "))}`,
    `DESCRIPTION:${esc(`${e.days ? `${e.days}, ` : ""}${e.hours}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}`;
}

async function share(e: EventStop) {
  const url = `${SITE.url}/#next-stops`;
  const text = `Enfes Gözleme at ${e.name}, ${formatDates(e)}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: "Enfes Gözleme", text, url });
      return "shared";
    } catch {
      return "cancelled";
    }
  }
  try {
    await navigator.clipboard.writeText(`${text} ${url}`);
    return "copied";
  } catch {
    return "failed";
  }
}

/** Reads public stops from the owner app feed when set, else from events.ts. */
function useStops() {
  const [stops, setStops] = useState<EventStop[]>(EVENTS);
  useEffect(() => {
    if (!EVENTS_FEED_URL) return;
    let cancelled = false;
    fetch(EVENTS_FEED_URL)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: unknown) => {
        if (!cancelled && Array.isArray(data) && data.length) setStops(data as EventStop[]);
      })
      .catch(() => {
        /* keep events.ts */
      });
    return () => {
      cancelled = true;
    };
  }, []);
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(todayISO()), []);
  return useMemo(
    () =>
      stops
        .filter((s) => !s.isPrivate)
        .filter((s) => (today ? s.end >= today : true))
        .sort((a, b) => a.start.localeCompare(b.start)),
    [stops, today],
  );
}

function StopRow({ e }: { e: EventStop }) {
  const [note, setNote] = useState("");
  return (
    <li className="card-24 flex flex-col gap-4 bg-white p-5 md:flex-row md:items-center md:justify-between">
      <div className="flex items-start gap-4">
        <span className="font-display min-w-[7.5rem] rounded-2xl bg-coral px-3 py-2 text-center text-sm leading-tight text-white">
          {formatDates(e)}
        </span>
        <div>
          <p className="text-lg font-bold text-ink">{e.name}</p>
          <p className="text-sm text-ink/70">
            {[e.venue, e.suburb].filter(Boolean).join(", ")}
            {" · "}
            {e.days ? `${e.days}, ` : ""}
            {e.hours}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={icsFor(e)}
          download={`enfes-${e.id}.ics`}
          className="pill bg-cream px-4 py-2 text-xs text-ink"
        >
          <CalendarPlus size={16} /> Add to calendar
        </a>
        <button
          type="button"
          onClick={async () => {
            const r = await share(e);
            if (r === "copied") setNote("Link copied");
            if (r === "failed") setNote("Couldn't copy the link");
            if (r === "copied" || r === "failed") setTimeout(() => setNote(""), 2500);
          }}
          className="pill bg-ink px-4 py-2 text-xs text-cream"
        >
          <Share2 size={16} /> Share
        </button>
        <span aria-live="polite" className="text-xs font-semibold text-coral">
          {note}
        </span>
      </div>
    </li>
  );
}

function PhotoRow({ photos, reverse }: { photos: string[]; reverse?: boolean }) {
  const loop = [...photos, ...photos];
  return (
    <div className="marquee-wrap overflow-hidden">
      <ul
        className={`marquee pausable gap-4 py-2 ${reverse ? "reverse" : ""}`}
        style={{ ["--marquee-duration" as string]: "55s" }}
      >
        {loop.map((p, i) => (
          <li
            key={`${p}-${i}`}
            aria-hidden={i >= photos.length}
            className="card-24 h-44 w-64 flex-none bg-cream md:h-56 md:w-80"
          >
            <Photo
              slot={p}
              alt={i < photos.length ? "Enfes at a past festival" : ""}
              className="h-full w-full object-cover"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function NextStops() {
  const stops = useStops();
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(stops.length / PAGE));
  const shown = stops.slice(page * PAGE, page * PAGE + PAGE);
  const live = stops.find((s) => s.isLive);
  const loop = [...PAST_EVENTS, ...PAST_EVENTS];
  const half = Math.ceil(EVENT_PHOTOS.length / 2);

  return (
    <section
      id="next-stops"
      aria-labelledby="events-heading"
      className="relative overflow-hidden bg-cream-light py-20 md:py-28"
    >
      <BigWord
        word="EVENTS"
        className="top-6"
        color="color-mix(in oklch, var(--cream) 70%, transparent)"
      />
      <div className="relative mx-auto max-w-5xl px-6">
        {live && (
          <div className="mb-6 flex justify-center">
            <span className="pill bg-coral text-white">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-white" /> We're live now at{" "}
              {live.name}
            </span>
          </div>
        )}
        <Heading id="events-heading" kicker={EVENTS_SECTION.kicker} text={EVENTS_SECTION.heading} />
        <p data-reveal className="mx-auto mt-6 max-w-xl text-center text-lg text-ink/80">
          {EVENTS_SECTION.text}
        </p>

        <div data-reveal className="mt-12">
          {shown.length ? (
            <ul className="flex flex-col gap-4">
              {shown.map((e) => (
                <StopRow key={e.id} e={e} />
              ))}
            </ul>
          ) : (
            <p className="card-24 bg-white p-6 text-center text-ink/80">
              New dates are coming soon. Follow us on Instagram to hear first.
            </p>
          )}
          {pages > 1 && (
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                disabled={page === 0}
                onClick={() => setPage((p) => p - 1)}
                aria-label="Earlier stops"
                className="round-btn h-12 w-12 bg-cream text-ink disabled:opacity-40"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                disabled={page >= pages - 1}
                onClick={() => setPage((p) => p + 1)}
                aria-label="Later stops"
                className="round-btn h-12 w-12 bg-cream text-ink disabled:opacity-40"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-16" aria-labelledby="as-seen-at">
        <p id="as-seen-at" className="font-display mb-5 text-center text-2xl text-ink">
          As seen at
        </p>
        <div className="marquee-wrap overflow-hidden">
          <ul
            className="marquee pausable gap-4 py-2"
            style={{ ["--marquee-duration" as string]: "38s" }}
          >
            {loop.map((ev, i) => (
              <li
                key={`${ev.name}-${i}`}
                aria-hidden={i >= PAST_EVENTS.length}
                className="flex-none"
              >
                <LogoCard item={ev} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 px-6" aria-labelledby="as-seen-on">
        <p id="as-seen-on" className="font-display mb-5 text-center text-2xl text-ink">
          As seen on
        </p>
        <ul className="flex flex-wrap justify-center gap-4">
          {PRESS.map((p) => (
            <li key={p.name}>
              <LogoCard item={p} />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14 flex flex-col gap-4">
        <PhotoRow photos={EVENT_PHOTOS.slice(0, half)} />
        <PhotoRow photos={EVENT_PHOTOS.slice(half)} reverse />
      </div>

      <div data-reveal className="mt-14 flex flex-col items-center gap-5 px-6 text-center">
        <p className="font-display text-3xl text-ink md:text-4xl">{EVENTS_SECTION.cta}</p>
        <a href={QUOTE_URL} className="pill bg-coral text-white">
          Get a quote
        </a>
      </div>
    </section>
  );
}

function LogoCard({ item }: { item: PastEvent }) {
  return (
    <figure className="group flex h-32 w-48 flex-col items-center justify-center gap-2 hard-shadow rounded-2xl border-2 border-ink bg-white px-4">
      <div className="flex h-14 w-full items-center justify-center">
        {item.logo ? (
          <img
            src={item.logo}
            alt={item.name}
            loading="lazy"
            className={
              item.mono === false
                ? "max-h-14 max-w-full object-contain"
                : "max-h-14 max-w-full object-contain opacity-85 transition duration-300 [filter:brightness(0)] group-hover:opacity-100 group-hover:[filter:none]"
            }
          />
        ) : (
          <span className="font-display text-center text-xl leading-tight text-ink">
            {item.name}
          </span>
        )}
      </div>
      <figcaption className="text-center text-xs font-semibold uppercase tracking-wider text-ink/60">
        {item.years ?? "\u00a0"}
      </figcaption>
    </figure>
  );
}
