import { createFileRoute } from "@tanstack/react-router";
import { EmployerPage } from "@/components/employer-page";
import { audienceCopy } from "@/lib/audiences";
import { markets } from "@/lib/markets";
import { buildPageMetadata } from "@/lib/page-metadata";
import { routeSeoContext } from "@/lib/route-seo";

export const Route = createFileRoute("/$market/employers")({
  head: ({ match }) => {
    const market = match.context.market, copy = audienceCopy[market].pages.employer;
    return buildPageMetadata(market, { title: `${copy.title} | ${markets[market].brand}`, description: copy.description, audience: "employer" }, routeSeoContext(match.context));
  },
  component: () => <EmployerPage market={Route.useRouteContext().market} />,
});
