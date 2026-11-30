import { audiencePath, type AudienceKey } from "@/lib/audiences";
import type { MarketKey } from "@/lib/markets";
import { TENANTS } from "@/tenants";
import { equivalentLanguageUrls, isSiteIndexable, publicSiteUrl, type SeoContext } from "@/lib/site";

export type HeadMeta = { title: string } | { name: string; content: string } | { property: string; content: string };
export interface SiteHead {
  meta: HeadMeta[];
  links: { rel: string; href: string; hrefLang?: string; type?: string }[];
  scripts?: { type: string; children: string }[];
}

function pagePath(market: MarketKey, audience?: AudienceKey) {
  return audience === "employer" ? audiencePath(market, audience) : `/${market}`;
}

export function pageLanguageAlternates(audience?: AudienceKey, context: SeoContext = {}): Record<string, string> {
  return equivalentLanguageUrls((market) => pagePath(market, audience), context);
}

export function buildContentHead(market: MarketKey, options: {
  title: string;
  description: string;
  path: string;
  alternates?: Record<string, string>;
  image?: string;
  imageAlt?: string;
  publishedTime?: string;
  noindex?: boolean;
}, context: SeoContext = {}): SiteHead {
  const tenant = TENANTS[market];
  const { title, description } = options;
  const url = publicSiteUrl(market, options.path, context);
  const imagePath = options.image && /^\/images\/[a-z0-9/_-]+\.(?:avif|gif|jpe?g|png|webp)$/i.test(options.image) ? options.image : "/images/slovenia-share.jpg";
  const image = url ? new URL(imagePath, url).href : null;
  const imageAlt = options.imageAlt ?? {
    ba: "Bledsko jezero i Julijske Alpe u Sloveniji",
    rs: "Bledsko jezero i Julijski Alpi u Sloveniji",
    si: "Blejsko jezero in Julijske Alpe v Sloveniji",
  }[market];

  const indexable = !options.noindex && isSiteIndexable(market, context);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: indexable ? "index, follow, max-image-preview:large" : "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:site_name", content: tenant.name },
      { property: "og:locale", content: tenant.locale.ogLocale },
      { property: "og:type", content: options.publishedTime ? "article" : "website" },
      ...(url ? [{ property: "og:url", content: url }] : []),
      ...(options.publishedTime ? [{ property: "article:published_time", content: options.publishedTime }] : []),
      ...(image ? [{ property: "og:image", content: image }, { property: "og:image:alt", content: imageAlt }] : []),
      { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(image ? [{ name: "twitter:image", content: image }, { name: "twitter:image:alt", content: imageAlt }] : []),
    ],
    links: [
      { rel: "icon", href: "/icon.svg", type: "image/svg+xml" },
      ...(url ? [{ rel: "canonical", href: url }] : []),
      ...(url && !options.noindex ? Object.entries(options.alternates ?? {}).map(([hrefLang, href]) => ({ rel: "alternate", hrefLang, href })) : []),
    ],
  };
}

export function buildPageMetadata(market: MarketKey, options: {
  title: string;
  description: string;
  audience?: AudienceKey;
  path?: string;
  noindex?: boolean;
}, context: SeoContext = {}): SiteHead {
  return buildContentHead(market, {
    ...options,
    path: options.path ?? pagePath(market, options.audience),
    alternates: options.path ? undefined : pageLanguageAlternates(options.audience, context),
  }, context);
}

export function jsonLd(data: unknown) {
  return {
    type: "application/ld+json",
    children: JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029"),
  };
}
