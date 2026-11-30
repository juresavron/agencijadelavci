import { createFileRoute } from "@tanstack/react-router";
import { EnquiryPage, validateInquirySearch } from "@/components/enquiry-page";
import { markets } from "@/lib/markets";
import { buildPageMetadata } from "@/lib/page-metadata";
import { routeSeoContext } from "@/lib/route-seo";

export const Route = createFileRoute("/$market/inquiry")({
  validateSearch: validateInquirySearch,
  head: ({ match }) => {
    const market = match.context.market;
    return buildPageMetadata(market, { title: `${markets[market].nav.contact} | ${markets[market].brand}`, description: markets[market].contact.description, path: `/${market}/upit`, noindex: true }, routeSeoContext(match.context));
  },
  component: () => <EnquiryPage market={Route.useRouteContext().market} search={Route.useSearch()} />,
});
