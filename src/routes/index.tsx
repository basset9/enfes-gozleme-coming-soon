import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Enfes Gözleme" },
      {
        name: "description",
        content: "Enfes Gözleme — new website coming soon",
      },
      { property: "og:title", content: "Enfes Gözleme" },
      {
        property: "og:description",
        content: "Enfes Gözleme — new website coming soon",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return <main>Enfes Gözleme — new website coming soon</main>;
}
