import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { getMarket } from "@/lib/markets";
import { PublicNotFound } from "@/components/public-not-found";

export const Route = createFileRoute("/$market")({
  beforeLoad: ({ params, context }) => {
    const market = getMarket(params.market);
    if (!market || (!context.preview && context.tenant?.key !== market.key)) throw notFound();
    return { market: market.key };
  },
  component: Outlet,
  notFoundComponent: () => <PublicNotFound market={getMarket(Route.useParams().market)?.key} />,
});
