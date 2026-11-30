import SiteLink from "./site-link";
import { Header } from "./header";
import { SiteFooter } from "./site-footer";
import type { MarketKey } from "@/lib/markets";

export function PublicNotFound({ market = "ba" }: { market?: MarketKey }) {
  const copy = {
    ba: { title: "Stranica nije pronađena.", description: "Potražite praktične vodiče na blogu ili se vratite na početnu stranicu.", home: "Na početnu", blog: "Pogledaj blog" },
    rs: { title: "Stranica nije pronađena.", description: "Potražite praktične vodiče na blogu ili se vratite na početnu stranicu.", home: "Na početnu", blog: "Pogledaj blog" },
    si: { title: "Stran ni najdena.", description: "Poiščite praktične vodiče na blogu ali se vrnite na začetno stran.", home: "Na začetno stran", blog: "Poglej blog" },
  }[market];
  return <><Header market={market} /><main id="sadrzaj" className="not-found shell"><p className="eyebrow">404</p><h1>{copy.title}</h1><p>{copy.description}</p><div className="hero-actions"><SiteLink className="button button-dark" href={`/${market}`}>{copy.home}</SiteLink><SiteLink className="text-link" href={`/${market}/blog`}>{copy.blog}</SiteLink></div></main><SiteFooter market={market} /></>;
}
