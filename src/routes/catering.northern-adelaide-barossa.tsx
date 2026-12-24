import { createFileRoute } from "@tanstack/react-router";

import { CateringLanding, cateringHead } from "@/components/enfes/CateringLanding";
import { GALLERY_HEADINGS, LANDING_GALLERIES } from "@/config/cateringGalleries";
import { CATERING_PAGES } from "@/config/cateringPages";

const page = CATERING_PAGES["northern-adelaide-barossa"];

export const Route = createFileRoute("/catering/northern-adelaide-barossa")({
  head: () => cateringHead(page),
  component: () => (
    <CateringLanding
      page={page}
      related={page.related}
      gallery={LANDING_GALLERIES["northern-adelaide-barossa"]}
      galleryHeading={GALLERY_HEADINGS["northern-adelaide-barossa"]}
    />
  ),
});
