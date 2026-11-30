import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { marketKeys, markets, type MarketKey } from "@/lib/markets";
import { contentPages, publicPageLabel, publicPagePath, publicPageUrl } from "@/lib/admin/presentation";
import styles from "@/styles/admin.module.css";

export function ContentWorkspace({ scope }: { scope?: MarketKey }) {
  const [search, setSearch] = useState("");
  const [interactive, setInteractive] = useState(false);
  useEffect(() => setInteractive(true), []);
  const rows = marketKeys.filter((market) => !scope || market === scope).flatMap((market) => contentPages.map((page) => ({ page, market })))
    .filter(({ page, market }) => `${publicPageLabel(market, page.key)} ${page.label} ${markets[market].country} ${market}`.toLowerCase().includes(search.toLowerCase()));
  return <section className={styles.panel} aria-label="Website pages">
    <div className={styles.toolbar}><label className={styles.field}>Search pages<input className={styles.control} type="search" disabled={!interactive} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Page or market" /></label><span className={styles.saveState}>{rows.length} pages</span></div>
    <div className={styles.tableWrap}><table className={styles.dataTable}>
      <thead><tr><th scope="col">Page</th><th scope="col">Market</th><th scope="col">Language</th><th scope="col">Public path</th><th scope="col">View</th></tr></thead>
      <tbody>{rows.map(({ page, market }) => <tr key={`${market}-${page.key}`}><td><strong>{publicPageLabel(market, page.key)}</strong><p className={styles.fieldHint}>{page.description}</p></td><td>{markets[market].country}</td><td>{markets[market].language}</td><td>{publicPagePath(market, page.key)}</td><td><a className={styles.previewLink} href={publicPageUrl(market, page.key)} target="_blank" rel="noopener noreferrer" aria-label={`View ${publicPageLabel(market, page.key)} for ${markets[market].country}`}>View page<ArrowUpRight size={14} aria-hidden="true" /></a></td></tr>)}</tbody>
    </table></div>
    {!rows.length && <div className={styles.emptyState}>No pages match this search.</div>}
  </section>;
}
