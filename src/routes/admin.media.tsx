import { createFileRoute } from "@tanstack/react-router";
import { AdminPageHeader } from "@/components/admin/page-header";
import { MediaManager } from "@/components/admin/media-manager";
import { getMediaLibrary } from "@/lib/admin/media";

export const Route = createFileRoute("/admin/media")({ component: Media });
function Media() {
  return <><AdminPageHeader title="Media library" description="Real photographs, source credits and images available to every market." /><MediaManager assets={getMediaLibrary()} /></>;
}
