import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import SiteLink from "./site-link";
import { markets, type MarketKey } from "@/lib/markets";
import { designCopy, traditionalCopy } from "@/lib/design-copy";
import { ui } from "@/lib/interface";
import { parseContacts } from "@/lib/contact";
import { audienceInquiryCopy } from "@/lib/audience-inquiry";
import { inquiryExperienceCopy } from "@/lib/inquiry-experience";
import type { AudienceKey } from "@/lib/audiences";
import { Header } from "./header";
import { InquiryForm } from "./inquiry-form";

export type InquirySearch = { tema?: "work" | "permit"; za?: "employer" };

export function validateInquirySearch(search: Record<string, unknown>): InquirySearch {
  return {
    ...(search.tema === "work" || search.tema === "permit" ? { tema: search.tema } : {}),
    ...(search.za === "employer" ? { za: search.za } : {}),
  };
}

export function EnquiryPage({ market, search }: { market: MarketKey; search: InquirySearch }) {
  const audience = search.za === "employer" ? "employer" : "worker";
  const topic = search.tema === "work" || search.tema === "permit" ? search.tema : "";
  return <EnquiryContent key={`${market}-${audience}-${topic}`} market={market} audience={audience} topic={topic} />;
}

function EnquiryContent({ market, audience, topic }: { market: MarketKey; audience: AudienceKey; topic: "" | "work" | "permit" }) {
  const content = markets[market], copy = audienceInquiryCopy[market];
  const [reviewing, setReviewing] = useState(false);
  const contacts = parseContacts(import.meta.env.VITE_PUBLIC_WHATSAPP_NUMBER, import.meta.env.VITE_PUBLIC_BUSINESS_EMAIL);
  return <>
    <a className="skip-link" href="#sadrzaj">{market === "si" ? "Preskoči na vsebino" : "Preskoči na sadržaj"}</a>
    <Header market={market} current="enquiry" />
    <main id="sadrzaj" className="enquiry-page shell" data-step={reviewing ? "review" : "form"}>
      <SiteLink className="enquiry-back" href={`/${market}`}><ArrowLeft size={15} aria-hidden="true" />{ui[market].back}</SiteLink>
      <div className="enquiry-heading" hidden={reviewing}><h1>{audience === "employer" ? copy.employerHeading : designCopy[market].footer.title}</h1><p>{audience === "employer" ? copy.employerIntro : traditionalCopy[market].contactIntro}</p>
        {!contacts.whatsapp && !contacts.email && <p className="availability-note">{inquiryExperienceCopy[market].availabilityNotice}</p>}
      </div>
      <InquiryForm market={market} contacts={contacts} initialSituation={topic} initialAudience={audience} onReviewChange={setReviewing} />
      <footer className="enquiry-footer"><SiteLink href={`/${market}/privatnost`}>{content.footer.privacy}</SiteLink></footer>
    </main>
  </>;
}
