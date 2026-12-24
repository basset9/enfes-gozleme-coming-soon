import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/enfes/LegalPage";
import { COOKIES } from "@/config/legal";
import { SITE } from "@/config/site";

const TITLE = "Cookie policy | Enfes Gözleme";
const DESCRIPTION =
  "What the Enfes Gözleme website keeps in your browser, and why. No tracking or advertising cookies.";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE.url}/cookies` },
      { property: "og:site_name", content: SITE.name },
    ],
    links: [{ rel: "canonical", href: `${SITE.url}/cookies` }],
  }),
  component: () => <LegalPage doc={COOKIES} />,
});
