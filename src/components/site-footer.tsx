import Link from "./site-link";
import { markets, type MarketKey } from "@/lib/markets";
import { audienceCopy, audiencePath } from "@/lib/audiences";
import { Brand } from "./header";
import { blogCopy } from "@/lib/blog";
import { designCopy, traditionalCopy } from "@/lib/design-copy";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter({ market, showEmployerLink = true }: { market: MarketKey; showEmployerLink?: boolean }) {
  const content = markets[market];
  const copy = designCopy[market], traditional = traditionalCopy[market];
  return <footer className="site-footer simple-footer"><div className="shell">
    <div className="footer-grid">
      <div className="footer-intro"><Brand market={market} /><p>{traditional.footerAbout}</p><span className="footer-location">{copy.common.visualNote}</span></div>
      <nav className="footer-links" aria-label={market === "si" ? "Povezave v nogi" : "Linkovi u podnožju"}>
        <h2>{traditional.footerNavigation}</h2>
        <Link href={`/${market}#podpora`}>{copy.navigation.services}</Link>
        <Link href={`/${market}#koraci`}>{copy.navigation.process}</Link>
        <Link href={`/${market}#pitanja`}>{copy.navigation.faq}</Link>
        <Link href={`/${market}/blog`}>{blogCopy[market].label}</Link>
      </nav>
      <div className="footer-support"><h2>{traditional.footerContact}</h2><p>{copy.hero.note}</p><Link className="button button-white" href={`/${market}/upit`}>{content.nav.contact}<ArrowUpRight size={17} aria-hidden="true" /></Link></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {content.brand}</span><div className="footer-utility"><Link href={`/${market}/privatnost`}>{content.footer.privacy}</Link>{showEmployerLink && <Link href={audiencePath(market, "employer")}>{audienceCopy[market].employerLabel}</Link>}</div><p>{content.footer.legal}</p></div>
  </div></footer>;
}
