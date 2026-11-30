import { createFileRoute } from "@tanstack/react-router";
import { MarketsView } from "@/components/admin/admin-pages";
import { selectedMarket } from "@/lib/admin/presentation";

export const Route = createFileRoute("/admin/markets")({ component: Markets });
function Markets() { return <MarketsView scope={selectedMarket(Route.useSearch().market)} />; }
