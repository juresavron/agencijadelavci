import Link from "./site-link";
import { ArrowLeft, ArrowUpRight, Check, Plus } from "lucide-react";
import { audienceCopy } from "@/lib/audiences";
import { designCopy } from "@/lib/design-copy";
import type { MarketKey } from "@/lib/markets";
import { questions } from "@/lib/questions";
import { ui } from "@/lib/interface";
import { MotionSurface } from "./motion-surface";
import { Header } from "./header";
import { SiteFooter } from "./site-footer";

export function EmployerPage({ market }: { market: MarketKey }) {
  const copy = audienceCopy[market].pages.employer;
  const enquiry = `/${market}/upit?za=employer`;
  return <>
    <a className="skip-link" href="#sadrzaj">{market === "si" ? "Preskoči na vsebino" : "Preskoči na sadržaj"}</a>
    <Header market={market} />
    <MotionSurface key={market}>
    <main id="sadrzaj" className="audience-page">
      <section className="audience-hero shell" aria-labelledby="employer-title">
        <div className="audience-hero-copy">
          <Link className="audience-back" href={`/${market}`}><ArrowLeft size={15} aria-hidden="true" />{ui[market].back}</Link>
          <p className="eyebrow">{copy.label}</p>
          <h1 id="employer-title" data-motion="hero">{copy.title}</h1>
          <p className="audience-intro" data-motion="hero" data-motion-order="1">{copy.description}</p>
          <Link className="button button-dark" href={enquiry}>{copy.cta}<ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="audience-visual"><img data-motion="hero-image" src="/images/document-support.webp" alt="" width={1120} height={1680} fetchPriority="high" /></div>
      </section>
      <section className="audience-body section shell" aria-label={copy.needsTitle}>
        <div className="audience-panel" data-motion="rise">
          <h2>{copy.needsTitle}</h2><p className="audience-note">{copy.intro}</p>
          <ul className="audience-detail-list">{copy.needs.map((item) => <li key={item}><Check size={17} aria-hidden="true" /><span>{item}</span></li>)}</ul>
        </div>
        <div className="audience-panel" data-motion="rise">
          <h2>{copy.prepareTitle}</h2>
          <ul className="audience-detail-list">{copy.prepare.map((item) => <li key={item}><Check size={17} aria-hidden="true" /><span>{item}</span></li>)}</ul>
        </div>
      </section>
      <section className="questions-section section shell" aria-labelledby="employer-questions">
        <div className="section-heading centered" data-motion="rise"><p className="eyebrow">{questions[market].label}</p><h2 id="employer-questions">{questions[market].title}</h2></div>
        <div className="questions-list" data-motion="rise">{copy.faq.map((item) => <details name="employer-questions" key={item.question}>
          <summary><span>{item.question}</span><Plus size={18} strokeWidth={1.5} aria-hidden="true" /></summary><p>{item.answer}</p>
        </details>)}</div>
      </section>
      <section className="audience-contact section shell" data-motion="rise" aria-labelledby="employer-contact">
        <h2 id="employer-contact">{designCopy[market].footer.title}</h2>
        <p>{designCopy[market].footer.description}</p>
        <Link className="button button-dark" href={enquiry}>{copy.cta}<ArrowUpRight size={16} aria-hidden="true" /></Link>
      </section>
    </main>
    </MotionSurface>
    <SiteFooter market={market} showEmployerLink={false} />
  </>;
}
