import { createFileRoute } from "@tanstack/react-router";

import { CateringLanding, cateringHead } from "@/components/enfes/CateringLanding";
import { GALLERY_HEADINGS, LANDING_GALLERIES } from "@/config/cateringGalleries";
import { CATERING_PAGES } from "@/config/cateringPages";

const page = CATERING_PAGES["weddings-adelaide"];

export const Route = createFileRoute("/catering/weddings-adelaide")({
  head: () => cateringHead(page),
  component: () => (
    <CateringLanding
      page={page}
      related={page.related}
      gallery={LANDING_GALLERIES["weddings-adelaide"]}
      galleryHeading={GALLERY_HEADINGS["weddings-adelaide"]}
    />
  ),
});
