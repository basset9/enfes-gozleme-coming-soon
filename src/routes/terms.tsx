import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/enfes/LegalPage";
import { TERMS } from "@/config/legal";
import { SITE } from "@/config/site";

const TITLE = "Catering terms | Enfes Gözleme";
const DESCRIPTION =
  "The catering terms for booking Enfes Gözleme: quotes, deposits, final numbers, allergies and cancellations.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/terms` },
      { property: "og:site_name", content: SITE.name },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/terms` }],
  }),
  component: () => <LegalPage doc={TERMS} />,
});
