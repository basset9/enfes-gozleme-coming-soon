import { createFileRoute } from "@tanstack/react-router";

import { CateringLanding, cateringHead } from "@/components/enfes/CateringLanding";
import { CATERING_PAGES } from "@/config/cateringPages";

const page = CATERING_PAGES["finger-food-adelaide"];

export const Route = createFileRoute("/catering/finger-food-adelaide")({
  head: () => cateringHead(page),
  component: () => <CateringLanding page={page} related={page.related} />,
});
