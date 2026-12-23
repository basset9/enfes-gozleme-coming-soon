import { createFileRoute } from "@tanstack/react-router";

import { CateringLanding, cateringHead } from "@/components/enfes/CateringLanding";
import { CATERING_PAGES } from "@/config/cateringPages";

const page = CATERING_PAGES["northern-adelaide-barossa"];

export const Route = createFileRoute("/catering/northern-adelaide-barossa")({
  head: () => cateringHead(page),
  component: () => <CateringLanding page={page} related={page.related} />,
});
