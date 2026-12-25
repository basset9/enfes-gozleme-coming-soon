import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Doodle } from "@/components/enfes/Doodle";
import { Photo } from "@/components/enfes/Photo";
import { StoryProgress } from "@/components/enfes/StoryProgress";
import { StoryRegularLogos } from "@/components/enfes/StoryRegularLogos";
import { FOUNDER_STORY } from "@/config/founder";
import { SITE } from "@/config/site";
import founderPortrait from "@/assets/media/enfes-founder-portrait.jpg.asset.json";
import festivalInterview from "@/assets/media/enfes-festival-interview.webp.asset.json";
import { Highlight } from "@/components/enfes/Highlight";

const storySchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: FOUNDER_STORY.title,
  description: FOUNDER_STORY.description,
  image: `${SITE.url}${founderPortrait.url}`,
  mainEntityOfPage: `${SITE.url}/our-story`,
  author: { "@type": "Organization", name: SITE.name, url: SITE.url },
  publisher: {
    "@type": "Organization",
    name: SITE.name,
    logo: { "@type": "ImageObject", url: `${SITE.url}${SITE.logo}` },
  },
  about: { "@type": "Person", name: "Mert", jobTitle: "Founder", worksFor: { "@type": "Organization", name: SITE.name } },
};

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: SITE.name, item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Mert’s story", item: `${SITE.url}/our-story` },
  ],
};

export const Route = createFileRoute("/our-story")({
  head: () => ({
    meta: [
      { title: "Mert’s Story | Enfes Gözleme" },
      { name: "description", content: FOUNDER_STORY.description },
      { property: "og:title", content: "Mert’s Story | Enfes Gözleme" },
      { property: "og:description", content: FOUNDER_STORY.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `${SITE.url}/our-story` },
      { property: "og:image", content: `${SITE.url}${founderPortrait.url}` },
      { property: "og:image:alt", content: "Mert, founder of Enfes Gözleme, holding a plate of gözleme" },
      { property: "og:site_name", content: SITE.name },
      { property: "og:locale", content: "en_AU" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Mert’s Story | Enfes Gözleme" },
      { name: "twitter:description", content: FOUNDER_STORY.description },
      { name: "twitter:image", content: `${SITE.url}${founderPortrait.url}` },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/our-story` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(storySchema) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbs) },
    ],
  }),
  component: FounderStory,
});

function FounderStory() {
  return (
    <main id="main-content" className="bg-cream-light text-ink">
      <StoryProgress />
      <article id="top">
        <header className="relative overflow-hidden bg-coral px-6 pb-14 pt-52 text-cream-light md:pb-20 md:pt-56">
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.2fr_1fr]">
            <div>
              <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">
                <ArrowLeft size={16} aria-hidden="true" /> Back to Enfes
              </Link>
              <p className="font-script mt-9 text-3xl text-cream">the founder’s story</p>
              <h1 className="font-display mt-4 text-[clamp(2.6rem,5.4vw,4.8rem)] leading-[1.04]">
                {FOUNDER_STORY.title}
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed">{FOUNDER_STORY.opening}</p>
              <div className="mt-8 flex items-center gap-3 border-t border-cream/40 pt-5 text-sm">
                <Doodle name="rollingPin" className="h-10 w-10 shrink-0" />
                <span>Family roots. Turkish tradition. An Adelaide story.</span>
              </div>
            </div>
            <div className="min-w-0">
            <figure className="relative md:rotate-2">
              <div className="card-24 bg-cream p-2">
                <Photo slot="story-stall.jpg" alt="Visitors queueing at the Enfes Gözleme festival stall" loading="eager" fetchPriority="high" sizes="(max-width: 767px) 100vw, 480px" className="aspect-[3/4] w-full rounded-2xl object-cover" />
                <figcaption className="font-script px-3 py-4 text-center text-2xl text-ink">From a family recipe to a festival favourite.</figcaption>
              </div>
            </figure>
            <StoryRegularLogos />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">
            <aside className="border-b border-ink/20 pb-8 lg:border-b-0 lg:pb-0" aria-label="Story chapters">
              <div className="lg:sticky lg:top-52">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-coral-dark">A story in five chapters</p>
                <nav aria-label="Chapters" className="mt-5">
                  <ol className="space-y-4">
                    {FOUNDER_STORY.chapters.map((chapter) => (
                      <li key={chapter.number}>
                        <a href={`#chapter-${chapter.number}`} className="flex items-start gap-3 text-sm leading-relaxed underline-offset-4 hover:underline">
                          <span className="text-coral-dark">{chapter.number}</span>
                          <span>{chapter.title}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </aside>
            <div className="min-w-0 max-w-2xl">
              {FOUNDER_STORY.chapters.map((chapter) => (
                <section key={chapter.number} id={`chapter-${chapter.number}`} aria-labelledby={`chapter-title-${chapter.number}`} className="mb-16 scroll-mt-52 last:mb-0 md:mb-20">
                  <p className="font-script text-2xl text-coral-dark">Chapter {chapter.number}</p>
                  <h2 id={`chapter-title-${chapter.number}`} className="font-display mt-3 text-3xl leading-[1.1] md:text-4xl">{chapter.title}</h2>
                  {chapter.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-6 text-base leading-[1.9] text-ink/85 md:text-lg"><Highlight text={paragraph} /></p>
                  ))}
                  {chapter.number === "02" && (
                    <figure className="relative mx-auto mt-10 max-w-md rounded-t-[7rem] rounded-b-3xl border-2 border-ink bg-cream p-3 shadow-[6px_6px_0_var(--coral)] md:-rotate-2 md:p-4">
                      <div className="overflow-hidden rounded-t-[6rem] rounded-b-xl border border-ink/30 p-2">
                        <img src={founderPortrait.url} alt="Mert smiling and holding a plate of gözleme" width={400} height={400} loading="lazy" decoding="async" className="aspect-square w-full rounded-t-[5.5rem] rounded-b-lg object-cover" />
                      </div>
                      <figcaption className="px-3 pb-3 pt-5 text-center">
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-dark">The heart behind Enfes</span>
                        <p className="font-script mt-2 text-3xl">An engineer’s mind. A cook’s heart.</p>
                        <div aria-hidden="true" className="mx-auto mt-4 flex items-center justify-center gap-3 text-coral-dark"><span className="h-px w-12 bg-coral-dark/40" /><Doodle name="rollingPin" className="h-7 w-7" /><span className="h-px w-12 bg-coral-dark/40" /></div>
                      </figcaption>
                    </figure>
                  )}
                  {chapter.number === "02" && (
                    <div className="my-10 border-y border-coral/30 py-8">
                      <Doodle name="gozleme" className="mb-3 h-14 w-14 text-coral" />
                      <p className="font-script text-4xl leading-tight text-coral-dark md:text-5xl">The setting changed. The family thread stayed.</p>
                    </div>
                  )}
                  {chapter.number === "03" && (
                    <figure className="relative mx-auto mt-10 max-w-md rounded-[2rem] border-2 border-ink bg-cream p-3 shadow-[6px_6px_0_var(--coral)] md:rotate-2 md:p-4">
                      <div aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 border border-ink/15 bg-sun/90" />
                      <div className="rounded-[1.5rem] border border-dashed border-coral-dark/60 p-2">
                        <Photo slot="lp-finger-food-1.jpg" alt="A piece of Enfes gözleme held up in front of the Enfes Gözleme stall" className="aspect-[4/5] w-full rounded-[1.1rem] object-cover" sizes="(max-width: 767px) 90vw, 448px" />
                      </div>
                      <figcaption className="px-3 pb-2 pt-4 text-center">
                        <p className="font-script text-2xl leading-snug text-coral-dark md:text-3xl">Turkish gözleme, made by hand and shared in Adelaide.</p>
                      </figcaption>
                    </figure>
                  )}
                  {chapter.number === "04" && (
                    <figure className="relative mt-10 rounded-3xl border-2 border-ink bg-cream p-4 shadow-[6px_6px_0_var(--ink)] md:rotate-1 md:p-6">
                      <div aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 border border-ink/15 bg-sun/90" />
                      <div className="rounded-xl border border-dashed border-coral-dark/60 p-2">
                        <img src={festivalInterview.url} alt="Mert at an Adelaide outdoor festival beside a reporter and filming equipment" width={768} height={768} loading="lazy" decoding="async" className="aspect-square w-full rounded-lg object-cover" />
                      </div>
                      <figcaption className="mt-5 border-t border-ink/20 pt-4">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-coral-dark">Beyond the family kitchen</p>
                        <p className="font-script mt-2 text-3xl">An Adelaide story, shared.</p>
                        <p className="mt-2 text-sm leading-relaxed text-ink/75">Mert at the festival, with Enfes Gözleme in the background.</p>
                      </figcaption>
                    </figure>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>

        <section aria-labelledby="tradition-heading" className="bg-cream px-6 py-16 text-center md:py-24">
          <Doodle name="sac" className="mx-auto h-20 w-20 text-coral" />
          <h2 id="tradition-heading" lang="tr" className="font-script mt-4 text-4xl text-coral-dark md:text-6xl">Gelenekten gelen lezzet</h2>
          <p className="mt-3 text-lg font-semibold">A taste of tradition</p>
          <p className="mx-auto mt-6 max-w-lg leading-relaxed">Now you know the story behind the stall. Come find us, and make Enfes part of your next Adelaide outing.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/" hash="menu" className="pill bg-coral text-white">Explore the menu <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link to="/" hash="next-stops" className="pill bg-cream-light text-ink">Find us next</Link>
          </div>
          <p className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-ink/75">
            Planning an event?{" "}
            <Link to="/" hash="catering" className="font-semibold text-coral-dark underline underline-offset-4">See our catering</Link>
            {" "}or read the{" "}
            <Link to="/" hash="faq" className="font-semibold text-coral-dark underline underline-offset-4">gözleme FAQ</Link>.
          </p>
        </section>
      </article>
    </main>
  );
}