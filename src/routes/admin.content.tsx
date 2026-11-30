import { createFileRoute } from "@tanstack/react-router";
import { AdminPageHeader } from "@/components/admin/page-header";
import { ContentWorkspace } from "@/components/admin/content-workspace";
import { selectedMarket } from "@/lib/admin/presentation";

export const Route = createFileRoute("/admin/content")({ component: Content });
function Content() {
  return <><AdminPageHeader title="Website content" description="Browse public pages and language versions for each market." /><ContentWorkspace scope={selectedMarket(Route.useSearch().market)} /></>;
}
