import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { SITE } from "@/config/site";

const TITLE = "Privacy | Enfes Gözleme";
const DESCRIPTION =
  "What Enfes Gözleme collects when you ask for a quote or follow the truck, how it's used and how to get it removed.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/privacy` },
      { property: "og:site_name", content: SITE.name },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/privacy` }],
  }),
  component: Privacy,
});

const SECTIONS = [
  {
    title: "What we collect",
    body: [
      "When you ask for a catering quote, we collect what you put in the form: your name, email, phone number and the details of your event.",
      "When you follow the truck, we collect your email address. We only add it to our list after you tap the link in our confirmation email.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "We use your quote details to reply to you, prepare your quote and run your event. We use your follow email to tell you where the truck will be next.",
      "We don't sell your details or share them with anyone for their own marketing.",
    ],
  },
  {
    title: "Where it's kept",
    body: [
      "Your details are kept in our booking system on our own website, and our emails are sent from it. Only the Enfes team can see them.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "Every follow email has an unsubscribe link, and one tap takes you off the list.",
      `To see, correct or delete what we hold about you, email us at ${SITE.email} and we'll sort it out.`,
    ],
  },
  {
    title: "Other sites",
    body: [
      "Our links to Instagram, Facebook and Google reviews take you to those sites, which have their own privacy policies.",
    ],
  },
];

function Privacy() {
  return (
    <main id="main-content" className="bg-cream-light px-6 pb-24 pt-44 text-ink md:pt-52">
      <article className="mx-auto max-w-2xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to Enfes
        </Link>
        <h1 className="font-display mt-6 text-4xl leading-tight md:text-5xl">Privacy</h1>
        <p className="mt-4 text-lg leading-relaxed">
          {SITE.legalName} (ABN {SITE.abn}) runs Enfes Gözleme. This page explains, in plain words,
          what we do with the details you give us.
        </p>
        {SECTIONS.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="font-display text-2xl">{section.title}</h2>
            {section.body.map((line) => (
              <p key={line} className="mt-3 leading-relaxed text-ink/85">
                {line}
              </p>
            ))}
          </section>
        ))}
        <p className="mt-12 text-sm text-ink/60">
          Questions? Email{" "}
          <a href={`mailto:${SITE.email}`} className="underline">
            {SITE.email}
          </a>{" "}
          or call{" "}
          <a href={SITE.phoneHref} className="underline">
            {SITE.phone}
          </a>
          .
        </p>
      </article>
    </main>
  );
}
