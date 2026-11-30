import { createFileRoute } from "@tanstack/react-router";
import { BlogIndex } from "@/components/blog-index";
import { buildBlogMetadata } from "@/lib/blog-metadata";
import { routeSeoContext } from "@/lib/route-seo";

export const Route = createFileRoute("/$market/blog/")({
  head: ({ match }) => buildBlogMetadata(match.context.market, undefined, routeSeoContext(match.context)),
  component: () => <BlogIndex market={Route.useRouteContext().market} />,
});
