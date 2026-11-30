import { createFileRoute } from "@tanstack/react-router";
import { SitemapView } from "@/components/admin/admin-pages";

export const Route = createFileRoute("/admin/sitemap")({ component: SitemapView });
