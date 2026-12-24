import { createFileRoute } from "@tanstack/react-router";

import { CateringLanding, cateringHead } from "@/components/enfes/CateringLanding";
import { GALLERY_HEADINGS, LANDING_GALLERIES } from "@/config/cateringGalleries";
import { CATERING_PAGES } from "@/config/cateringPages";

const page = CATERING_PAGES["food-truck-hire-adelaide"];

export const Route = createFileRoute("/catering/food-truck-hire-adelaide")({
  head: () => cateringHead(page),
  component: () => (
    <CateringLanding
      page={page}
      related={page.related}
      gallery={LANDING_GALLERIES["food-truck-hire-adelaide"]}
      galleryHeading={GALLERY_HEADINGS["food-truck-hire-adelaide"]}
    />
  ),
});
