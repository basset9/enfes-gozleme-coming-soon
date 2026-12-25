import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { QUOTE_URL, SITE } from "@/config/site";
import type { LegalDoc } from "@/config/legal";

import { SafeEmail } from "./SafeEmail";

/** Text in [[double brackets]] is waiting on Enfes and shows highlighted until it's filled in. */
function Text({ text }: { text: string }) {
  const parts = text.split(/(\[\[[^\]]+\]\])/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[[") ? (
          <mark key={i} className="rounded bg-yellow-200 px-1 text-ink">
            {p.slice(2, -2)}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

const hasPlaceholder = (doc: LegalDoc) => JSON.stringify(doc).includes("[[");

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <main id="main-content" className="bg-cream-light px-6 pb-24 pt-44 text-ink md:pt-52">
      <article className="mx-auto max-w-2xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to Enfes
        </Link>
        {hasPlaceholder(doc) && (
          <p className="mt-6 rounded-2xl border-2 border-ink bg-yellow-100 px-4 py-3 text-sm font-semibold">
            Draft for review. Highlighted parts are waiting on Enfes.
          </p>
        )}
        <h1 className="font-display mt-6 text-4xl leading-tight md:text-5xl">{doc.title}</h1>
        <p className="mt-2 text-sm text-ink/60">Last updated {doc.updated}</p>
        {doc.intro.map((line) => (
          <p key={line} className="mt-4 text-lg leading-relaxed">
            <Text text={line} />
          </p>
        ))}
        {doc.sections.map((section, n) => (
          <section key={section.title} className="mt-10">
            <h2 className="font-display text-2xl">
              {n + 1}. {section.title}
            </h2>
            {section.body?.map((line) => (
              <p key={line} className="mt-3 leading-relaxed text-ink/85">
                <Text text={line} />
              </p>
            ))}
            {section.list && (
              <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-ink/85">
                {section.list.map((line) => (
                  <li key={line}>
                    <Text text={line} />
                  </li>
                ))}
              </ul>
            )}
            {section.after?.map((line) => (
              <p key={line} className="mt-3 leading-relaxed text-ink/85">
                <Text text={line} />
              </p>
            ))}
          </section>
        ))}
        <p className="mt-12 text-sm text-ink/60">
          {SITE.legalName} (ABN {SITE.abn}), South Australia. Questions? Email{" "}
          <SafeEmail user={SITE.emailUser} domain={SITE.emailDomain} className="underline" />
          {", "}use our{" "}
          <a href={QUOTE_URL} className="underline">
            quote form
          </a>{" "}
          or call{" "}
          <a href={SITE.phoneHref} className="underline">
            {SITE.phone}
          </a>
          .
        </p>
        <p className="mt-3 text-sm text-ink/60">
          See also our{" "}
          <Link to="/terms" className="underline">
            catering terms
          </Link>
          ,{" "}
          <Link to="/privacy" className="underline">
            privacy policy
          </Link>{" "}
          and{" "}
          <Link to="/cookies" className="underline">
            cookie policy
          </Link>
          .
        </p>
      </article>
    </main>
  );
}
