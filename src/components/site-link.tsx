import { Link as RouterLink, defaultParseSearch, type AnyRouter } from "@tanstack/react-router";
import type { ComponentPropsWithRef } from "react";
import { internalPath, TENANTS } from "@/tenants";

export type SiteLinkProps = Omit<ComponentPropsWithRef<"a">, "href"> & { href: string };

function routeDestination(href: string) {
  const hashIndex = href.indexOf("#");
  const destination = hashIndex < 0 ? href : href.slice(0, hashIndex);
  const hash = hashIndex < 0 ? "" : href.slice(hashIndex + 1);
  const queryIndex = destination.indexOf("?");
  const pathname = queryIndex < 0 ? destination : destination.slice(0, queryIndex);
  const query = queryIndex < 0 ? "" : destination.slice(queryIndex + 1);
  const search: Record<string, unknown> = defaultParseSearch(query);
  const market = pathname.split("/")[1];
  const internal = market === "ba" || market === "rs" || market === "si"
    ? internalPath(TENANTS[market], pathname)
    : pathname;
  return { pathname: internal, search, hash };
}

/** Preserve the public href API while the router handles locale/domain rewrites. */
export function SiteLink({ href, children, ...props }: SiteLinkProps) {
  // This decision is identical during SSR and hydration. External/protocol URLs,
  // local fragments and downloads keep the browser's native anchor behavior.
  if (!href.startsWith("/") || href.startsWith("//") || props.download !== undefined) {
    return <a {...props} href={href}>{children}</a>;
  }

  const { pathname, search, hash } = routeDestination(href);
  // Registry-generated hrefs are concrete strings rather than route templates.
  // Widen only this adapter's router type; anchor props remain fully typed.
  return <RouterLink<AnyRouter, string, string>
    {...props}
    to={pathname}
    search={search}
    hash={hash}
    activeProps={{}}
    activeOptions={{ exact: true, includeHash: true, includeSearch: false }}
  >{children}</RouterLink>;
}

export default SiteLink;
