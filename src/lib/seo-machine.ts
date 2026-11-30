import type { MarketKey } from "@/lib/markets";
import { audiencePath } from "@/lib/audiences";
import { blogPostKeys, blogPosts, blogPostPath } from "@/lib/blog";
import { pageLanguageAlternates } from "@/lib/page-metadata";
import { blogLanguageAlternates } from "@/lib/blog-metadata";
import { isSiteIndexable, publicSiteUrl, siteOrigin, type SeoContext } from "@/lib/site";

export interface SitemapEntry { url: string; alternates: Record<string, string>; lastModified?: string }

export function getSitemapEntries(market: MarketKey, context: SeoContext = {}): SitemapEntry[] {
  if (!isSiteIndexable(market, context)) return [];
  return [
    { url: publicSiteUrl(market, "/", context)!, alternates: pageLanguageAlternates(undefined, context) },
    { url: publicSiteUrl(market, audiencePath(market, "employer"), context)!, alternates: pageLanguageAlternates("employer", context) },
    { url: publicSiteUrl(market, "/blog", context)!, alternates: blogLanguageAlternates(undefined, context) },
    ...blogPostKeys.map((key) => ({ url: publicSiteUrl(market, blogPostPath(market, key), context)!, alternates: blogLanguageAlternates(key, context), lastModified: blogPosts[market][key].date })),
  ];
}

function xml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export function buildSitemapXml(market: MarketKey, context: SeoContext = {}): string {
  const entries = getSitemapEntries(market, context).map((entry) => "  <url>\n    <loc>" + xml(entry.url) + "</loc>\n" +
    (entry.lastModified ? "    <lastmod>" + xml(entry.lastModified) + "</lastmod>\n" : "") +
    Object.entries(entry.alternates).map(([language, href]) => "    <xhtml:link rel=\"alternate\" hreflang=\"" + xml(language) + "\" href=\"" + xml(href) + "\" />\n").join("") + "  </url>").join("\n");
  return "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\" xmlns:xhtml=\"http://www.w3.org/1999/xhtml\">\n" + entries + "\n</urlset>\n";
}

export function buildRobotsTxt(market: MarketKey, context: SeoContext = {}): string {
  if (!isSiteIndexable(market, context)) return "User-agent: *\nDisallow: /\n";
  return "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/admin\nSitemap: " + siteOrigin(market) + "/sitemap.xml\n";
}
