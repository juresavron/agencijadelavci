import Link from "./site-link";
import { ArrowUpRight } from "lucide-react";
import { markets, type MarketKey } from "@/lib/markets";
import { designCopy } from "@/lib/design-copy";
import { blogCopy } from "@/lib/blog";
import { mobileNavigationCopy } from "@/lib/navigation-copy";
import { MobileNavigation } from "./mobile-navigation";

export function Brand({ market }: { market: MarketKey }) {
  return <Link className="brand" href={`/${market}`} aria-label={markets[market].brand}>
    <span className="brand-symbol" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 26 26" fill="none"><path d="M5 19.5h6.5V13H18V6.5M12 6.5h6v6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
    <span className="brand-wordmark">{markets[market].brand}<span className="brand-caption">{designCopy[market].common.slovenia}</span></span>
  </Link>;
}

export function Header({ market, current }: { market: MarketKey; current?: "blog" | "enquiry" }) {
  const copy = designCopy[market];
  const mobileCopy = mobileNavigationCopy[market];
  return <header className={`site-header${current === "enquiry" ? " site-header-enquiry" : ""}`}>
    <div className="header-inner">
      <Brand market={market} />
      <nav className="simple-nav" aria-label="Navigacija">
        <Link href={`/${market}#podpora`}>{copy.navigation.services}</Link>
        <Link href={`/${market}#koraci`}>{copy.navigation.process}</Link>
        <Link href={`/${market}#pitanja`}>{copy.navigation.faq}</Link>
        <Link href={`/${market}/blog`} aria-current={current === "blog" ? "page" : undefined}>{blogCopy[market].label}</Link>
      </nav>
      <Link className="header-cta" href={`/${market}/upit`} aria-label={copy.navigation.contact}><span className="header-cta-label">{copy.navigation.contact}</span><span className="header-cta-short" aria-hidden="true">{mobileCopy.shortContact}</span><ArrowUpRight size={15} aria-hidden="true" /></Link>
      <MobileNavigation id={`${market}-mobile-menu`} label={mobileCopy.menu} navigationLabel={mobileCopy.navigation} links={[
        { href: `/${market}#podpora`, label: copy.navigation.services },
        { href: `/${market}#koraci`, label: copy.navigation.process },
        { href: `/${market}#pitanja`, label: copy.navigation.faq },
        { href: `/${market}/blog`, label: blogCopy[market].label, current: current === "blog" },
      ]} contact={{ href: `/${market}/upit`, label: copy.navigation.contact }} />
    </div>
  </header>;
}
