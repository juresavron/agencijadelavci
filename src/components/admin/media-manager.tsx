import { ExternalLink } from "lucide-react";
import type { LibraryAsset } from "@/lib/admin/media";
import styles from "@/styles/admin.module.css";

function imageSize(asset: LibraryAsset): string {
  return `${asset.width} × ${asset.height}${asset.bytes ? ` · ${Math.ceil(asset.bytes / 1024)} KB` : ""}`;
}

export function MediaManager({ assets }: { assets: LibraryAsset[] }) {
  return <section className={styles.panel} aria-labelledby="library-title">
    <div className={styles.panelHeader}><h2 id="library-title" className={styles.sectionTitle}>Website photographs</h2><span className={styles.saveState}>{assets.length} {assets.length === 1 ? "image" : "images"} · View only</span></div>
    {assets.length ? <div className={styles.mediaGrid}>{assets.map((asset) => <article key={asset.url} className={styles.mediaCard}>
      <img className={styles.mediaImage} src={asset.url} alt="" width={asset.width} height={asset.height} loading="lazy" />
      <div>
        <h3>{asset.name}</h3><p>{imageSize(asset)}</p><p>{asset.credit}</p><p><span className={styles.statusBadge}>{asset.license}</span> · Included with the website</p>
        <a className={styles.previewLink} href={asset.sourceUrl} target="_blank" rel="noopener noreferrer">Source photograph<ExternalLink size={13} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
        <p>Image URL<br /><a className={styles.previewLink} href={asset.url} target="_blank" rel="noopener noreferrer">{asset.url}<ExternalLink size={13} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></p>
      </div>
    </article>)}</div> : <div className={styles.emptyState}><h3>No photographs to display</h3></div>}
  </section>;
}
