import { ArrowLeft } from "lucide-react";
import SiteLink from "./site-link";
import { markets, type MarketKey } from "@/lib/markets";
import { ui } from "@/lib/interface";
import { Brand } from "./header";

export function PrivacyPage({ market }: { market: MarketKey }) {
  const content = markets[market], copy = ui[market];
  return <><a className="skip-link" href="#sadrzaj">{market === "si" ? "Preskoči na vsebino" : "Preskoči na sadržaj"}</a><header className="privacy-header shell"><Brand market={market} /><SiteLink className="text-link" href={`/${market}`}><ArrowLeft size={16} aria-hidden="true" />{copy.back}</SiteLink></header><main id="sadrzaj" className="privacy-content shell"><p className="eyebrow">{content.brand}</p><h1>{copy.privacyTitle}</h1><p className="privacy-intro">{copy.privacyIntro}</p>{copy.privacySections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}</main></>;
}
