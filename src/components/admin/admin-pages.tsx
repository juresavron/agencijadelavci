import { ArrowUpRight, Check, CircleDashed } from "lucide-react";
import { SiteLink as Link } from "@/components/site-link";
import { AdminPageHeader } from "./page-header";
import { marketKeys, markets, type MarketKey } from "@/lib/markets";
import { adminDate, contentPages, publicPageLabel, publicPagePath, publicPageUrl } from "@/lib/admin/presentation";
import type { AuditEntry, SharedSettings } from "@/lib/admin/types";
import { TENANTS } from "@/tenants";
import styles from "@/styles/admin.module.css";

export function OverviewView({ scope, settings, audit }: { scope?: MarketKey; settings: SharedSettings; audit: AuditEntry[] }) {
  const visibleMarkets = marketKeys.filter((market) => !scope || market === scope);
  const configuredDomains = marketKeys.filter((market) => Boolean(TENANTS[market].siteUrl));
  const checks = [
    { ready: Boolean(settings.whatsapp || settings.email), label: "Enquiry channel configuration", detail: "Review the configured WhatsApp number and business email.", href: "/admin/settings" },
    { ready: configuredDomains.length === marketKeys.length, label: "Market domain configuration", detail: `${configuredDomains.length} of ${marketKeys.length} market domains configured.`, href: "/admin/markets" },
    { ready: true, label: "View market pages", detail: "Browse worker, employer, blog, enquiry and privacy pages.", href: "/admin/content" },
  ];
  return <>
    <AdminPageHeader title="Overview" description="A read-only overview of the website and market configuration."><Link className={styles.buttonSecondary} href={`/admin/content?market=${scope ?? "all"}`}>View pages<ArrowUpRight size={15} aria-hidden="true" /></Link></AdminPageHeader>
    <div className={styles.statsGrid}>
      <Link className={styles.statCard} href={`/admin/markets?market=${scope ?? "all"}`}><h2>Markets</h2><p className={styles.statValue}>{visibleMarkets.length}</p><p className={styles.statHint}>{scope ? markets[scope].country : "Bosnia & Herzegovina, Serbia and Slovenia"}</p></Link>
      <Link className={styles.statCard} href={`/admin/content?market=${scope ?? "all"}`}><h2>Public pages</h2><p className={styles.statValue}>{visibleMarkets.length * contentPages.length}</p><p className={styles.statHint}>Worker, employer, blog, enquiry and privacy pages.</p></Link>
      <Link className={styles.statCard} href="/admin/settings"><h2>Contact channels connected</h2><p className={styles.statValue}>{Number(Boolean(settings.whatsapp)) + Number(Boolean(settings.email))}<span className={styles.fieldHint}> / 2</span></p><p className={styles.statHint}>WhatsApp and business email.</p></Link>
    </div>
    <section className={styles.panel}><div className={styles.panelHeader}><h2 className={styles.sectionTitle}>Site status</h2></div><ul className={styles.checkList}>{checks.map((check) => <li key={check.label}>{check.ready ? <Check size={18} aria-hidden="true" /> : <CircleDashed size={18} aria-hidden="true" />}<div><Link className={styles.previewLink} href={`${check.href}?market=${scope ?? "all"}`}>{check.label}</Link><p className={styles.fieldHint}>{check.detail}</p></div><span className={styles.statusBadge}>{check.ready ? "Ready" : "To do"}</span></li>)}</ul></section>
    <section className={styles.panel}><div className={styles.panelHeader}><h2 className={styles.sectionTitle}>Recent activity</h2><Link className={styles.previewLink} href={`/admin/activity?market=${scope ?? "all"}`}>View activity</Link></div>{audit.length ? <ul className={styles.auditList}>{audit.slice(0, 5).map((entry) => <li key={entry.id}><strong>{entry.summary}</strong><p className={styles.fieldHint}>{entry.actor} · {entry.market?.toUpperCase() ?? "All markets"} · {adminDate(entry.createdAt)}</p></li>)}</ul> : <div className={styles.emptyState}><h3>No access events yet</h3><p>Administrator sign-ins and sign-outs will appear here.</p></div>}</section>
    <p className={styles.fieldHint}>Enquiries are prepared in the visitor’s browser and sent through their chosen app. This website does not collect an inbox or track visitor traffic.</p>
  </>;
}

export function MarketsView({ scope }: { scope?: MarketKey }) {
  const visibleMarkets = marketKeys.filter((market) => !scope || market === scope);
  return <><AdminPageHeader title="Markets" description="View market domains, languages and localized public paths." /><section className={styles.panel}><div className={styles.tableWrap}><table className={styles.dataTable}>
    <thead><tr><th>Market</th><th>Language</th><th>Domain & status</th><th>Actions</th></tr></thead>
    <tbody>{visibleMarkets.map((market) => <tr key={market}><td><strong>{markets[market].country}</strong><p className={styles.fieldHint}>{market.toUpperCase()}</p></td><td>{markets[market].language}<p className={styles.fieldHint}>{markets[market].locale}</p></td><td>{TENANTS[market].domain ?? "Not configured"}<p className={styles.fieldHint}>{TENANTS[market].live && TENANTS[market].siteUrl ? "Live" : "Pre-live · noindex"}</p></td><td><div className={styles.pageActions}><Link className={styles.buttonSecondary} href={`/admin/content?market=${market}`}>Browse pages</Link><a className={styles.previewLink} href={publicPageUrl(market, "home")} target="_blank" rel="noopener noreferrer">View site<ArrowUpRight size={14} aria-hidden="true" /></a></div></td></tr>)}</tbody>
  </table></div></section><p className={styles.notice}>One shared application serves the configured market domains. Paths and language identifiers are managed in source/deployment configuration. The public website has no language selector.</p></>;
}

export function SettingsView({ settings }: { settings: SharedSettings }) {
  const domains = marketKeys.map((market) => TENANTS[market].domain).filter(Boolean);
  const rows = [
    ["Brand name", settings.brand], ["WhatsApp number", settings.whatsapp || "Not configured"], ["Business email", settings.email || "Not configured"],
    ["Market domains", domains.length ? domains.join(", ") : "Not configured"], ["Search indexing", "Enabled separately for configured live market domains"],
    ["Application", "TanStack Start · one Cloudflare Worker"], ["Administrator authentication", "Supabase Auth and Postgres"],
    ["Enquiry handling", "Browser-local review, then WhatsApp or email"],
  ];
  return <><AdminPageHeader title="Contact & settings" description="A read-only view of the website configuration." /><section className={styles.panel}><div className={styles.panelHeader}><h2 className={styles.sectionTitle}>Deployment configuration</h2></div><div className={styles.tableWrap}><table className={styles.dataTable}><tbody>{rows.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></section><p className={styles.fieldHint}>These values are managed in the deployment configuration. No publishing or settings editing is available in this panel.</p></>;
}

export function SitemapView() {
  const configuredDomains = marketKeys.filter((market) => Boolean(TENANTS[market].siteUrl));
  return <>
    <AdminPageHeader title="SEO & sitemap" description="View each market’s public URL map and search-indexing state."><a className={styles.buttonSecondary} href="/robots.txt" target="_blank" rel="noopener noreferrer">View robots.txt</a></AdminPageHeader>
    <div className={styles.notice}><strong>{configuredDomains.length ? "Market domains configured" : "Search indexing is disabled"}</strong><p>{configuredDomains.length ? "Each live market uses its own canonical origin and sitemap." : "Configure the market domains and explicit live flags before enabling indexing."}</p></div>
    <section className={styles.panel}><div className={styles.panelHeader}><h2 className={styles.sectionTitle}>Public content pages</h2><a className={styles.previewLink} href="/sitemap.xml" target="_blank" rel="noopener noreferrer">View current-host sitemap<ArrowUpRight size={14} aria-hidden="true" /></a></div><div className={styles.tableWrap}><table className={styles.dataTable}><thead><tr><th>Page</th><th>Market</th><th>Canonical URL</th><th>Indexing</th><th>Metadata</th></tr></thead><tbody>{marketKeys.flatMap((market) => contentPages.filter((page) => page.indexable).map((page) => {
      const tenant = TENANTS[market];
      return <tr key={`${market}-${page.key}`}><td>{publicPageLabel(market, page.key)}</td><td>{markets[market].country}</td><td>{tenant.siteUrl ? publicPageUrl(market, page.key) : `Not configured · ${publicPagePath(market, page.key)}`}</td><td><span className={styles.statusBadge}>{tenant.siteUrl && tenant.live ? "Indexable" : "Noindex"}</span></td><td><a className={styles.previewLink} href={publicPageUrl(market, page.key)} target="_blank" rel="noopener noreferrer">View page</a></td></tr>;
    }))}</tbody></table></div></section>
    <p className={styles.fieldHint}>Enquiry, privacy and admin pages stay non-indexable. Market domains publish host-specific sitemaps; preview paths remain available for review.</p>
  </>;
}

export function ActivityView({ entries }: { entries: AuditEntry[] }) {
  return <><AdminPageHeader title="Activity" description="Administrator sign-ins and sign-outs." /><section className={styles.panel}>{entries.length ? <div className={styles.tableWrap}><table className={styles.dataTable}><thead><tr><th>Change</th><th>Market</th><th>Administrator</th><th>Time</th></tr></thead><tbody>{entries.map((entry) => <tr key={entry.id}><td><strong>{entry.summary}</strong><p className={styles.fieldHint}>{entry.action}</p></td><td>{entry.market?.toUpperCase() ?? "All markets"}</td><td>{entry.actor}</td><td>{adminDate(entry.createdAt)}</td></tr>)}</tbody></table></div> : <div className={styles.emptyState}><h2 className={styles.sectionTitle}>No access events yet</h2><p>Successful sign-ins and sign-outs are recorded here.</p></div>}</section><p className={styles.fieldHint}>Showing the 50 most recent access events. Times use Europe/Ljubljana.</p></>;
}
