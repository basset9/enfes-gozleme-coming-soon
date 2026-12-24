import { createFileRoute } from "@tanstack/react-router";

import { CateringLanding, cateringHead } from "@/components/enfes/CateringLanding";
import { GALLERY_HEADINGS, LANDING_GALLERIES } from "@/config/cateringGalleries";
import { CATERING_PAGES } from "@/config/cateringPages";

const page = CATERING_PAGES["finger-food-adelaide"];

export const Route = createFileRoute("/catering/finger-food-adelaide")({
  head: () => cateringHead(page),
  component: () => (
    <CateringLanding
      page={page}
      related={page.related}
      gallery={LANDING_GALLERIES["finger-food-adelaide"]}
      galleryHeading={GALLERY_HEADINGS["finger-food-adelaide"]}
    />
  ),
});
