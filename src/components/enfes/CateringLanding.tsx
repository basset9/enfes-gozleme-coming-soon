import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";

import { RegularAppearances } from "@/components/enfes/Appearances";
import { GalleryDialog, type GalleryPhoto } from "@/components/enfes/Lightbox";
import { PAST_EVENTS, PRESS_LOGOS, type PastEvent } from "@/config/pastEvents";
import { Doodle } from "@/components/enfes/Doodle";
import { Photo } from "@/components/enfes/Photo";
import {
  CATERING_HUB,
  CATERING_PAGES,
  type CateringPage,
  type CateringSlug,
  type LandingFaq,
} from "@/config/cateringPages";
import { REVIEWS } from "@/config/reviews";
import { QUOTE_URL, SITE } from "@/config/site";

type PageLike = Pick<
  CateringPage,
  | "path"
  | "title"
  | "description"
  | "h1"
  | "serviceType"
  | "areaServed"
  | "faqs"
  | "photo"
  | "navLabel"
>;

/** <head> for a catering page: meta, canonical, Service + FAQPage + BreadcrumbList schema. */
export function cateringHead(page: PageLike, isHub = false) {
  const url = `${SITE.url}${page.path}`;
  const image = `${SITE.url}${SITE.ogImage}`;
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    serviceType: page.serviceType,
    description: page.description,
    url,
    areaServed: page.areaServed.map((name) => ({ "@type": "Place", name })),
    provider: {
      "@type": "FoodEstablishment",
      name: SITE.name,
      url: SITE.url,
      telephone: SITE.phone,
      email: SITE.email,
      servesCuisine: "Turkish",
      logo: `${SITE.url}${SITE.logo}`,
      sameAs: [SITE.instagram, SITE.facebook],
    },
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const crumbs = [
    { "@type": "ListItem", position: 1, name: SITE.name, item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: CATERING_HUB.navLabel,
      item: `${SITE.url}${CATERING_HUB.path}`,
    },
  ];
  if (!isHub) crumbs.push({ "@type": "ListItem", position: 3, name: page.navLabel, item: url });
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs,
  };

  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:site_name", content: SITE.name },
      { property: "og:locale", content: "en_AU" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: page.title },
      { name: "twitter:description", content: page.description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(service) },
      { type: "application/ld+json", children: JSON.stringify(faq) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbs) },
    ],
  };
}

const CLIENTS = PAST_EVENTS.filter((e) => e.catering);
const PROOF = [
  "Gluttony 2020–2025",
  "Lucky Dumpling Market 2019–2024",
  "Royal Adelaide Show",
  "20 to 300+ guests",
  "100% halal",
];

function LogoImg({ item, height }: { item: PastEvent; height: number }) {
  if (!item.logo) return <span className="font-display text-lg text-ink">{item.name}</span>;
  return (
    <img
      src={item.logo.src}
      alt={item.name}
      width={item.logo.width}
      height={item.logo.height}
      loading="lazy"
      decoding="async"
      style={{ height }}
      className="w-auto max-w-[9rem] object-contain"
    />
  );
}

/** Right under the hero: who has booked us, where we've been seen, and the quick facts. */
function TrustBand() {
  return (
    <section aria-labelledby="trust-heading" className="border-b border-ink/10 bg-white px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <h2 id="trust-heading" className="sr-only">
          Trusted by Adelaide organisations and festivals
        </h2>
        <ul className="flex flex-wrap justify-center gap-2" aria-label="At a glance">
          {PROOF.map((p) => (
            <li
              key={p}
              className="rounded-full border border-coral/40 bg-cream-light px-4 py-1.5 text-sm font-semibold text-ink"
            >
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-8 grid items-center gap-8 md:grid-cols-[1.6fr_1fr]">
          <div>
            <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-coral-dark md:text-left">
              Catering for
            </p>
            <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 md:justify-start">
              {CLIENTS.map((c) => (
                <li key={c.name}>
                  <LogoImg item={c} height={40} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-coral-dark md:text-left">
              As seen at
            </p>
            <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 md:justify-start">
              {PRESS_LOGOS.map((c) => (
                <li key={c.name}>
                  <LogoImg item={c} height={36} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Photo grid; any photo opens the full-screen viewer at that photo. */
function LandingGallery({ photos, heading }: { photos: GalleryPhoto[]; heading: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section aria-labelledby="landing-gallery" className="px-6 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-script text-center text-3xl text-coral">see it in pictures</p>
        <h2
          id="landing-gallery"
          className="font-display mt-1 text-center text-3xl text-ink md:text-4xl"
        >
          {heading}
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {photos.map((photo, i) => (
            <li
              key={photo.slot}
              className={
                i === 0
                  ? "col-span-2 row-span-2"
                  : i === photos.length - 1 && photos.length % 2 === 0
                    ? "col-span-2"
                    : undefined
              }
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${photo.alt}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl"
              >
                <Photo
                  slot={photo.slot}
                  alt={photo.alt}
                  sizes={
                    i === 0 ? "(max-width: 767px) 100vw, 600px" : "(max-width: 767px) 50vw, 300px"
                  }
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    i === photos.length - 1 && i > 0 && photos.length % 2 === 0
                      ? "aspect-[2/1]"
                      : "aspect-square"
                  }`}
                />
                <span className="round-btn absolute bottom-3 right-3 h-9 w-9 bg-cream/90 text-ink opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand size={16} aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {open !== null && (
        <GalleryDialog
          photos={photos}
          index={open}
          onIndex={setOpen}
          onClose={() => setOpen(null)}
          contain
        />
      )}
    </section>
  );
}

function QuoteButton({ light = false }: { light?: boolean }) {
  return (
    <a
      href={QUOTE_URL}
      className={`pill ${light ? "bg-cream-light text-ink" : "bg-coral text-white"}`}
    >
      Get a quote <ArrowRight size={18} aria-hidden="true" />
    </a>
  );
}

function FaqList({ faqs }: { faqs: LandingFaq[] }) {
  return (
    <section aria-labelledby="landing-faq" className="bg-cream px-6 py-16 md:py-20">
      <div className="mx-auto max-w-3xl">
        <h2 id="landing-faq" className="font-display text-center text-3xl text-ink md:text-4xl">
          Questions, answered
        </h2>
        <ul className="mt-10 space-y-4">
          {faqs.map((f, i) => (
            <li key={f.q} className="card-24 bg-white">
              <details open={i === 0} className="group px-6 py-5">
                <summary className="cursor-pointer list-none font-semibold text-ink marker:hidden">
                  {f.q}
                </summary>
                <p className="mt-3 leading-relaxed text-ink/80">{f.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function RelatedLinks({ slugs, heading }: { slugs: CateringSlug[]; heading: string }) {
  return (
    <nav aria-label={heading} className="mx-auto mt-14 max-w-6xl px-6">
      <h2 className="font-display text-2xl text-ink md:text-3xl">{heading}</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {slugs.map((slug) => {
          const p = CATERING_PAGES[slug];
          return (
            <li key={slug}>
              <a
                href={p.path}
                className="card-24 block h-full bg-white px-6 py-5 transition-transform hover:-translate-y-0.5"
              >
                <span className="font-display text-xl text-ink">{p.navLabel}</span>
                <span className="mt-2 block text-sm leading-relaxed text-ink/75">{p.cardText}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-coral-dark">
                  See more <ArrowRight size={14} aria-hidden="true" />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

type LandingProps = {
  page: Omit<PageLike, "title" | "description" | "serviceType" | "areaServed"> & {
    kicker: string;
    lead: string;
    sections: CateringPage["sections"];
  };
  /** The hub lists every service page; a service page lists its related pages. */
  related: CateringSlug[];
  gallery: GalleryPhoto[];
  galleryHeading: string;
  isHub?: boolean;
};

export function CateringLanding({
  page,
  related,
  gallery,
  galleryHeading,
  isHub = false,
}: LandingProps) {
  return (
    <main id="main-content" className="bg-cream-light text-ink">
      <header className="relative overflow-hidden bg-coral px-6 pb-14 pt-52 text-cream-light md:pb-20 md:pt-56">
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.2fr_1fr]">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm font-semibold">
              {isHub ? (
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                >
                  <ArrowLeft size={16} aria-hidden="true" /> Back to Enfes
                </Link>
              ) : (
                <a
                  href={CATERING_HUB.path}
                  className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                >
                  <ArrowLeft size={16} aria-hidden="true" /> All catering
                </a>
              )}
            </nav>
            <p className="font-script mt-9 text-3xl text-cream">{page.kicker}</p>
            <h1 className="font-display mt-4 text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.04]">
              {page.h1}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed">{page.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QuoteButton light />
              <a
                href={SITE.phoneHref}
                className="text-sm font-semibold underline underline-offset-4"
              >
                Or call {SITE.phone}
              </a>
            </div>
          </div>
          <figure className="min-w-0 md:rotate-2">
            <div className="card-24 bg-cream p-2">
              <Photo
                slot={page.photo.slot}
                alt={page.photo.alt}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 767px) 100vw, 480px"
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
            </div>
          </figure>
        </div>
      </header>

      <TrustBand />

      <LandingGallery photos={gallery} heading={galleryHeading} />

      <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
        {page.sections.map((section) => (
          <section key={section.heading} className="mb-14 last:mb-0">
            <h2 className="font-display text-3xl leading-[1.1] md:text-4xl">{section.heading}</h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="mt-5 text-base leading-[1.85] text-ink/85 md:text-lg">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-5 space-y-2">
                {section.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-base leading-relaxed text-ink/85 md:text-lg"
                  >
                    <Doodle name="gozleme" className="mt-1 h-5 w-5 shrink-0 text-coral" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <div className="mt-12 rounded-3xl border-2 border-ink bg-cream p-6 shadow-[6px_6px_0_var(--coral)] md:p-8">
          <p className="font-display text-2xl">Tell us about your event</p>
          <p className="mt-2 leading-relaxed text-ink/80">
            Date, venue and guest numbers are all we need to send your quote.
          </p>
          <div className="mt-5">
            <QuoteButton />
          </div>
        </div>
      </div>

      <RelatedLinks
        slugs={related}
        heading={isHub ? "Catering for every kind of event" : "More catering options"}
      />

      <div className="mt-16">
        <RegularAppearances />
      </div>

      <section aria-labelledby="landing-reviews" className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            id="landing-reviews"
            className="font-display text-center text-3xl text-ink md:text-4xl"
          >
            What people say
          </h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {REVIEWS.map((r) => (
              <li key={r.name} className="card-24 bg-white px-6 py-5">
                <blockquote className="whitespace-pre-line leading-relaxed text-ink/85">
                  “{r.quote}”
                </blockquote>
                <p className="mt-3 text-sm font-semibold text-coral-dark">
                  {r.name}, Google review
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqList faqs={page.faqs} />

      <section className="bg-coral px-6 py-16 text-center text-cream-light md:py-20">
        <p className="font-display text-3xl md:text-4xl">Ready when you are</p>
        <p className="mx-auto mt-3 max-w-lg leading-relaxed">
          Hand-rolled gözleme, cooked fresh for your guests. 100% halal.
        </p>
        <div className="mt-7 flex justify-center">
          <QuoteButton light />
        </div>
        <p className="mt-6 text-sm">
          <Link to="/" hash="menu" className="underline underline-offset-4">
            See the full menu
          </Link>
          {" · "}
          <Link to="/our-story" className="underline underline-offset-4">
            Mert’s story
          </Link>
        </p>
      </section>
    </main>
  );
}
