import { marketKeys, type MarketKey } from "@/lib/markets";
import { blogPostKeys, blogPosts, blogPostPath, type BlogPostKey } from "@/lib/blog";
import { TENANTS, localizedPath } from "@/tenants";
export type ContentPage = "home" | "employer" | "enquiry" | "privacy" | "blog" | BlogPostKey;

export const contentPages: { key: ContentPage; label: string; description: string; indexable: boolean }[] = [
  { key: "home", label: "Worker homepage", description: "Hero, journey, services and questions", indexable: true },
  { key: "employer", label: "Employer support", description: "The separate page behind the footer link", indexable: true },
  { key: "enquiry", label: "Enquiry", description: "Worker and employer forms and reviews", indexable: false },
  { key: "privacy", label: "Privacy", description: "Privacy information and data handling", indexable: false },
  { key: "blog", label: "Blog", description: "Practical articles about working in Slovenia", indexable: true },
  ...blogPostKeys.map((key) => ({ key, label: "Blog article", description: "A localized practical guide for workers", indexable: true })),
];
export function selectedMarket(value?: string | string[]): MarketKey | undefined { return typeof value === "string" && marketKeys.includes(value as MarketKey) ? value as MarketKey : undefined; }
export function publicPagePath(market: MarketKey, page: ContentPage) {
  let path: string;
  if (page === "home") path = `/${market}`;
  else if (page === "employer") path = `/${market}/employers`;
  else if (page === "enquiry") path = `/${market}/inquiry`;
  else if (page === "privacy") path = `/${market}/privacy`;
  else if (page === "blog") path = `/${market}/blog`;
  else path = blogPostPath(market, page);
  return localizedPath(TENANTS[market], path);
}
export function publicPageUrl(market: MarketKey, page: ContentPage) { return `${TENANTS[market].siteUrl ?? ""}${publicPagePath(market, page)}`; }
export function publicPageLabel(market: MarketKey, page: ContentPage) {
  return (blogPostKeys as readonly string[]).includes(page)
    ? blogPosts[market][page as BlogPostKey].title
    : contentPages.find((item) => item.key === page)?.label ?? page;
}
export function adminDate(value: string | null) { return value ? new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Ljubljana" }).format(new Date(value)) : "Built-in content"; }
