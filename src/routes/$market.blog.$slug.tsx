import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogArticle } from "@/components/blog-article";
import { getBlogPost } from "@/lib/blog";
import { buildBlogMetadata } from "@/lib/blog-metadata";
import { routeSeoContext } from "@/lib/route-seo";

export const Route = createFileRoute("/$market/blog/$slug")({
  loader: ({ params, context }) => {
    const post = getBlogPost(context.market, params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ match, loaderData }) => loaderData ? buildBlogMetadata(match.context.market, loaderData.key, routeSeoContext(match.context)) : {},
  component: () => <BlogArticle market={Route.useRouteContext().market} post={Route.useLoaderData()} />,
});
