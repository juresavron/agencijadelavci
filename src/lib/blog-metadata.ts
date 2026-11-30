import { blogCopy, blogPosts, blogPostPath, type BlogPostKey } from "@/lib/blog";
import type { MarketKey } from "@/lib/markets";
import { TENANTS } from "@/tenants";
import { equivalentLanguageUrls, isSiteIndexable, publicSiteUrl, type SeoContext } from "@/lib/site";
import { buildContentHead, jsonLd, type SiteHead } from "@/lib/page-metadata";
import { getBlogSources } from "@/lib/blog-sources";

function blogPath(market: MarketKey, postKey?: BlogPostKey) {
  return postKey ? blogPostPath(market, postKey) : `/${market}/blog`;
}

export function blogLanguageAlternates(postKey?: BlogPostKey, context: SeoContext = {}): Record<string, string> {
  return equivalentLanguageUrls((market) => blogPath(market, postKey), context);
}

export function buildBlogMetadata(market: MarketKey, postKey?: BlogPostKey, context: SeoContext = {}): SiteHead {
  const tenant = TENANTS[market];
  const post = postKey ? blogPosts[market][postKey] : undefined;
  const copy = blogCopy[market];
  const title = `${post?.title ?? copy.title} | ${tenant.name}`;
  const description = post?.excerpt ?? copy.intro;
  const url = publicSiteUrl(market, blogPath(market, postKey), context);
  const head = buildContentHead(market, {
    title, description, path: blogPath(market, postKey),
    alternates: blogLanguageAlternates(postKey, context),
    image: post?.image,
    imageAlt: post?.title,
    publishedTime: post?.date,
  }, context);
  if (post && url && isSiteIndexable(market, context)) head.scripts = [jsonLd({
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: post.title, description: post.excerpt, datePublished: post.date,
    inLanguage: tenant.locale.hreflang, mainEntityOfPage: url,
    image: new URL(post.image, url).href,
    publisher: { "@type": "Organization", name: tenant.name },
    citation: getBlogSources(post.sourceIds).map((source) => source.url),
  })];
  return head;
}
