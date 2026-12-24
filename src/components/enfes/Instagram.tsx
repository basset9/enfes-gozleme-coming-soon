import { Instagram as InstagramIcon } from "lucide-react";

import { INSTA_PHOTOS } from "@/config/content";
import { SITE } from "@/config/site";

import { Drip } from "./Drip";
import { Photo } from "./Photo";

function TextRow({
  text,
  tone,
  reverse,
}: {
  text: string;
  tone: "dark" | "cream";
  reverse?: boolean;
}) {
  const items = Array.from({ length: 6 }, () => text);
  return (
    <div className="overflow-hidden" aria-hidden="true">
      <div
        className={`marquee ${reverse ? "reverse" : ""}`}
        style={{ ["--marquee-duration" as string]: "30s" }}
      >
        {[...items, ...items].map((t, i) => (
          <span
            key={i}
            className={`font-display whitespace-nowrap px-6 text-[clamp(3rem,9vw,8rem)] ${tone === "dark" ? "text-ink" : "text-cream"}`}
          >
            {t} <span className="text-white">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Instagram() {
  return (
    <>
      <section
        aria-labelledby="insta-heading"
        className="relative overflow-hidden bg-coral py-20 md:py-28"
      >
        <h2 id="insta-heading" className="sr-only">
          Follow us on Instagram {SITE.instagramHandle}
        </h2>
        <TextRow text="FOLLOW US ON INSTAGRAM" tone="dark" />
        <TextRow text={SITE.instagramHandle.toUpperCase()} tone="cream" reverse />

        <ul
          data-stagger
          className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-4 px-6 md:grid-cols-3 lg:grid-cols-6"
        >
          {INSTA_PHOTOS.map((p, i) => (
            <li key={p}>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="card-24 group relative block aspect-square bg-cream"
                aria-label={`Instagram post ${i + 1} on ${SITE.instagramHandle}`}
              >
                <Photo
                  slot={p}
                  alt=""
                  sizes="(min-width: 1024px) 180px, (min-width: 768px) 33vw, 50vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ink/0 text-white opacity-0 transition group-hover:bg-ink/40 group-hover:opacity-100">
                  <InstagramIcon size={34} />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div data-reveal className="mt-12 flex justify-center">
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="pill bg-cream text-ink"
          >
            <InstagramIcon size={18} /> Follow us
          </a>
        </div>
        <p
          data-reveal
          className="font-display mt-10 px-4 text-center text-[clamp(1.7rem,5vw,4rem)] leading-none text-cream-light drop-shadow-[3px_3px_0_var(--ink)]"
        >
          #enfesdelights
        </p>
      </section>
      <Drip from="var(--coral)" to="var(--cream-light)" />
    </>
  );
}
