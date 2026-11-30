import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "@/components/privacy-page";
import { markets } from "@/lib/markets";
import { ui } from "@/lib/interface";
import { buildPageMetadata } from "@/lib/page-metadata";
import { routeSeoContext } from "@/lib/route-seo";

export const Route = createFileRoute("/$market/privacy")({
  head: ({ match }) => {
    const market = match.context.market;
    return buildPageMetadata(market, { title: `${ui[market].privacyTitle} | ${markets[market].brand}`, description: ui[market].privacyIntro, path: `/${market}/privatnost`, noindex: true }, routeSeoContext(match.context));
  },
  component: () => <PrivacyPage market={Route.useRouteContext().market} />,
});
