import type { MarketKey } from "@/lib/markets";

export type InternalRouteKey = "/" | "/inquiry" | "/privacy" | "/employers" | "/blog";

export interface SiteConfig {
  key: MarketKey;
  domain: string | null;
  siteUrl: string | null;
  name: string;
  live: boolean;
  locale: { lang: string; hreflang: string; ogLocale: string; intl: string };
  routeSlugs: Record<InternalRouteKey, string>;
}
