import { createFileRoute } from "@tanstack/react-router";
import { OverviewView } from "@/components/admin/admin-pages";
import { getAdminActivityFn, getAdminSettingsFn } from "@/lib/admin/functions";
import { selectedMarket } from "@/lib/admin/presentation";

export const Route = createFileRoute("/admin/overview")({
  loader: async () => {
    const [settings, audit] = await Promise.all([getAdminSettingsFn(), getAdminActivityFn()]);
    return { settings, audit };
  },
  component: Overview,
});
function Overview() {
  const { settings, audit } = Route.useLoaderData();
  return <OverviewView scope={selectedMarket(Route.useSearch().market)} settings={settings} audit={audit} />;
}
