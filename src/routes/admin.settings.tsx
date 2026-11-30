import { createFileRoute } from "@tanstack/react-router";
import { SettingsView } from "@/components/admin/admin-pages";
import { getAdminSettingsFn } from "@/lib/admin/functions";

export const Route = createFileRoute("/admin/settings")({ loader: () => getAdminSettingsFn(), component: Settings });
function Settings() { return <SettingsView settings={Route.useLoaderData()} />; }
