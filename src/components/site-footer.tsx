import Link from "./site-link";
import { markets, type MarketKey } from "@/lib/markets";
import { audienceCopy, audiencePath } from "@/lib/audiences";
import { Brand } from "./header";
import { blogCopy } from "@/lib/blog";

export function SiteFooter({ market, showEmployerLink = true }: { market: MarketKey; showEmployerLink?: boolean }) {
  const content = markets[market];
  return <footer className="site-footer simple-footer"><div className="shell">
    <div className="footer-simple-top">
      <Brand market={market} />
      <nav className="footer-links" aria-label={market === "si" ? "Povezave v nogi" : "Linkovi u podnožju"}>
        <Link href={`/${market}/blog`}>{blogCopy[market].label}</Link>
        {showEmployerLink && <Link href={audiencePath(market, "employer")}>{audienceCopy[market].employerLabel}</Link>}
        <Link href={`/${market}/privatnost`}>{content.footer.privacy}</Link>
      </nav>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {content.brand}</span><p>{content.footer.legal}</p></div>
  </div></footer>;
}
