import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing-page";
import { designCopy } from "@/lib/design-copy";
import { markets } from "@/lib/markets";
import { buildPageMetadata } from "@/lib/page-metadata";
import { routeSeoContext } from "@/lib/route-seo";

export const Route = createFileRoute("/$market/")({
  head: ({ match }) => {
    const market = match.context.market, copy = designCopy[market];
    return buildPageMetadata(market, { title: `${copy.hero.title} ${copy.hero.titleAccent} | ${markets[market].brand}`, description: copy.hero.description }, routeSeoContext(match.context));
  },
  component: () => <LandingPage market={Route.useRouteContext().market} />,
});
