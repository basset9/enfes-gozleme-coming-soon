import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/enfes/LegalPage";
import { PRIVACY } from "@/config/legal";
import { SITE } from "@/config/site";

const TITLE = "Privacy policy | Enfes Gözleme";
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
  component: () => <LegalPage doc={PRIVACY} />,
});
