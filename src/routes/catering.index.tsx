import { createFileRoute } from "@tanstack/react-router";

import { CateringLanding, cateringHead } from "@/components/enfes/CateringLanding";
import { GALLERY_HEADINGS, HUB_GALLERY } from "@/config/cateringGalleries";
import { CATERING_HUB, CATERING_SLUGS } from "@/config/cateringPages";

export const Route = createFileRoute("/catering/")({
  head: () => cateringHead(CATERING_HUB, true),
  component: () => (
    <CateringLanding
      page={CATERING_HUB}
      related={CATERING_SLUGS}
      gallery={HUB_GALLERY}
      galleryHeading={GALLERY_HEADINGS.hub}
      isHub
    />
  ),
});
