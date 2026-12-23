import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { PressAppearances, RegularAppearances } from "@/components/enfes/Appearances";
import { BackToTop } from "@/components/enfes/BackToTop";
import { Catering } from "@/components/enfes/Catering";
import { CateringSplit } from "@/components/enfes/CateringSplit";
import { Cursor } from "@/components/enfes/Cursor";
import { Faq } from "@/components/enfes/Faq";
import { Footer } from "@/components/enfes/Footer";
import { Hero } from "@/components/enfes/Hero";
import { Instagram } from "@/components/enfes/Instagram";
import { Intro } from "@/components/enfes/Intro";
import { Menu } from "@/components/enfes/Menu";
import { Navbar } from "@/components/enfes/Navbar";
import { NextStops } from "@/components/enfes/NextStops";
import { Quote } from "@/components/enfes/Quote";
import { QuotePopup } from "@/components/enfes/QuotePopup";
import { Reviews } from "@/components/enfes/Reviews";
import { Story } from "@/components/enfes/Story";
import { FAQS } from "@/config/faq";
import { MENU } from "@/config/menu";
import { SITE } from "@/config/site";
import { useEnfesMotion } from "@/hooks/use-enfes-motion";

const schema = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}${SITE.ogImage}`,
  logo: `${SITE.url}${SITE.logo}`,
  telephone: SITE.phone,
  email: SITE.email,
  servesCuisine: "Turkish",
  areaServed: "Adelaide, South Australia",
  address: { "@type": "PostalAddress", ...SITE.address },
  sameAs: [SITE.instagram, SITE.facebook],
  hasMenu: {
    "@type": "Menu",
    hasMenuSection: MENU.map((tab) => ({
      "@type": "MenuSection",
      name: tab.title,
      hasMenuItem: tab.items.map((item) => ({
        "@type": "MenuItem",
        name: item.name,
        ...(item.description ? { description: item.description } : {}),
      })),
    })),
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE.title },
      { name: "description", content: SITE.description },
      { property: "og:title", content: SITE.title },
      { property: "og:description", content: SITE.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE.url },
      { property: "og:image", content: `${SITE.url}${SITE.ogImage}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE.url}${SITE.ogImage}` },
    ],
    links: [{ rel: "canonical", href: SITE.url }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(schema) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
    ],
  }),
  component: Index,
});

function Index() {
  const ref = useRef<HTMLDivElement>(null);
  useEnfesMotion(ref);

  return (
    <div ref={ref} className="bg-cream-light text-ink">
      <a
        href="#intro"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <PressAppearances />
        <Intro />
        <Story />
        <CateringSplit />
        <Menu />
        <Catering />
        <NextStops />
        <Instagram />
        <Reviews />
        <Faq />
        <Quote />
        <RegularAppearances />
      </main>
      <Footer />
      <BackToTop />
      <QuotePopup />
    </div>
  );
}
