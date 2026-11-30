import Link from "./site-link";
import { ArrowUpRight, BriefcaseBusiness, Check, FileText, MessageCircle, Compass, Plus } from "lucide-react";
import { markets, type MarketKey } from "@/lib/markets";
import { designCopy, traditionalCopy } from "@/lib/design-copy";
import { Header } from "./header";
import { SiteFooter } from "./site-footer";
import { BlogPreview } from "./blog-shared";
import { InquiryLink } from "./inquiry-link";
import { MotionSurface } from "./motion-surface";
import { questions } from "@/lib/questions";
import { ProcessIllustration } from "./process-illustration";
import { ServiceIllustration } from "./service-illustration";
import { serviceCopy } from "@/lib/service-copy";

export function LandingPage({ market }: { market: MarketKey }) {
  const content = markets[market];
  const copy = designCopy[market];
  const traditional = traditionalCopy[market];
  const faq = questions[market];
  const services = serviceCopy[market];
  const reassuranceIcons = [MessageCircle, FileText, Compass];

  return <>
    <a className="skip-link" href="#sadrzaj">{market === "si" ? "Preskoči na vsebino" : "Preskoči na sadržaj"}</a>
    <Header market={market} />
    <MotionSurface key={market}>
      <main id="sadrzaj">
        <section className="hero-frame" aria-labelledby="hero-title">
          <picture className="hero-media">
            <source media="(max-width: 640px)" srcSet="/images/slovenia-bled-mobile.webp" width={850} height={1280} />
            <img className="hero-photo" data-motion="hero-image" src="/images/slovenia-bled-hero.webp" alt="" width={2000} height={1126} fetchPriority="high" />
          </picture>
          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero shell">
            <div className="hero-copy">
              <p className="hero-eyebrow" data-motion="hero">{copy.hero.eyebrow}</p>
              <h1 id="hero-title" data-motion="hero" data-motion-order="0">{copy.hero.title}<br /><span>{copy.hero.titleAccent}</span></h1>
              <p className="hero-description" data-motion="hero" data-motion-order="1">{copy.hero.description}</p>
              <div className="hero-actions" data-motion="hero" data-motion-order="2">
                <Link className="button button-dark hero-primary" href={`/${market}/upit`}>{copy.hero.primaryCta}<ArrowUpRight size={18} aria-hidden="true" /></Link>
                <InquiryLink market={market} topic="permit" className="button button-white hero-secondary" showArrow={false}>{traditional.heroPermitCta}</InquiryLink>
              </div>
              <p className="hero-note"><Check size={16} aria-hidden="true" />{copy.hero.note}</p>
            </div>
          </div>
        </section>

        <div className="reassurance-strip shell">
          {traditional.reassurance3.map((item, index) => {
            const Icon = reassuranceIcons[index];
            return <div className="reassurance-item" key={item.title}><span className="reassurance-icon"><Icon size={21} strokeWidth={1.6} aria-hidden="true" /></span><div><h2>{item.title}</h2><p>{item.description}</p></div></div>;
          })}
        </div>

        <section id="situacije" className="situation-section section shell" aria-labelledby="situations-title">
          <div className="section-heading editorial-heading" data-motion="rise"><div><p className="eyebrow">{copy.situation.label}</p><h2 id="situations-title">{copy.situation.title}</h2></div><p>{traditional.supportDescription}</p></div>
          <div className="situation-grid" data-motion="cards">
            {copy.situation.items.map((item, index) => <InquiryLink market={market} topic={item.value} ariaLabel={item.cta} className="choice-card" showArrow={false} key={item.value}>
              <img className="choice-photo" src={index === 0 ? "/images/workshop-support.webp" : "/images/document-support.webp"} alt="" width={1120} height={1680} loading="lazy" />
              <span className="choice-tag">{index === 0 ? <BriefcaseBusiness size={13} /> : <FileText size={13} />}{index === 0 ? traditional.menuWork : traditional.menuPermit}</span>
              <div className="choice-copy"><h3>{item.title}</h3><p>{item.description}</p><span className="choice-action">{item.cta}<ArrowUpRight size={18} aria-hidden="true" /></span></div>
            </InquiryLink>)}
          </div>
        </section>

        <section id="koraci" className="process-section section shell" aria-labelledby="process-title">
          <div className="section-heading editorial-heading" data-motion="rise"><div><p className="eyebrow">{copy.pathway.label}</p><h2 id="process-title">{copy.pathway.title}</h2></div><p>{copy.pathway.description}</p></div>
          <div className="process-journey">
            <ProcessIllustration market={market} />
            <div className="process-notes">
              {copy.pathway.items.map((item, index) => <article className="process-step" data-motion="rise" data-step={index} data-highlighted={index === 0 ? "true" : "false"} aria-labelledby={`process-step-${index}`} key={item.title}>
                <span className="process-index" aria-hidden="true">0{index + 1}</span><h3 id={`process-step-${index}`}>{item.title}</h3><p>{item.description}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section id="podpora" className="service-section section shell" aria-labelledby="service-title">
          <div className="service-split">
            <div className="service-art" data-motion="service"><ServiceIllustration market={market} /></div>
            <div className="service-copy" data-motion="rise" data-motion-order="1">
              <p className="eyebrow">{services.label}</p>
              <h2 id="service-title">{services.title}</h2>
              <p className="service-intro">{services.description}</p>
              <ul className="service-points">
                {services.items.map((item) => <li key={item.title}><span className="service-point-icon"><Check size={15} strokeWidth={1.6} aria-hidden="true" /></span><div><h3>{item.title}</h3><p>{item.description}</p></div></li>)}
              </ul>
              <Link className="text-link service-link" href={`/${market}/upit`}>{services.cta}<ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <section id="pitanja" className="questions-section section shell" aria-labelledby="questions-title">
          <div className="section-heading centered" data-motion="rise"><p className="eyebrow">{faq.label}</p><h2 id="questions-title">{faq.title}</h2></div>
          <div className="questions-list" data-motion="rise">
            {faq.items.map((item) => <details name="questions" key={item.question}>
              <summary><span>{item.question}</span><Plus size={18} strokeWidth={1.5} aria-hidden="true" /></summary>
              <p>{item.answer}</p>
            </details>)}
          </div>
        </section>

        <BlogPreview market={market} />

        <section id="kontakt" className="contact-section section shell" aria-labelledby="contact-title">
          <div className="contact-banner" data-motion="rise"><div className="contact-copy"><p className="eyebrow">{copy.common.slovenia}</p><h2 id="contact-title">{copy.footer.title}</h2><p>{copy.footer.description}</p></div>
            <Link className="button button-dark" href={`/${market}/upit`}>{content.nav.contact}<ArrowUpRight size={16} /></Link>
          </div>
        </section>
      </main>
    </MotionSurface>
    <SiteFooter market={market} />
  </>;
}
