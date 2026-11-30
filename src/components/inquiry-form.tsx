import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "./site-link";
import { ArrowRight, Check, Mail, MessageCircle, Pencil, ShieldCheck } from "lucide-react";
import { markets, type MarketKey } from "@/lib/markets";
import { ui } from "@/lib/interface";
import { contactLinks, type ContactConfig } from "@/lib/contact";
import type { AudienceKey } from "@/lib/audiences";
import { audienceInquiryCopy, type InquirySituation } from "@/lib/audience-inquiry";

export function InquiryForm({ market, contacts, initialSituation = "", initialAudience }: { market: MarketKey; contacts: ContactConfig; initialSituation?: "" | "work" | "permit"; initialAudience?: AudienceKey }) {
  const content = markets[market].contact.form;
  const copy = ui[market];
  const audienceCopy = audienceInquiryCopy[market];
  const workerCitizenship = market === "rs" ? "RS" : market === "ba" ? "BA" : "";
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [interactive, setInteractive] = useState(false);
  const audience: AudienceKey = initialAudience ?? "worker";
  const [citizenship, setCitizenship] = useState(audience === "worker" ? workerCitizenship : "");
  const [situation, setSituation] = useState<InquirySituation>(initialAudience === "employer" ? "" : initialSituation);
  const [fields, setFields] = useState({ name: "", email: "", company: "", message: "" });
  const [consent, setConsent] = useState(false);
  useEffect(() => setInteractive(true), []);
  const resultRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const isEmployer = audience === "employer";
  const subject = isEmployer ? audienceCopy.employerSubject : copy.messageTitle;
  const links = contactLinks(contacts, subject, message ?? "");
  const hasContactChannel = Boolean(contacts.whatsapp || contacts.email);
  const situationOptions = isEmployer ? audienceCopy.employerSituationOptions : content.situationOptions;

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    if (!value("name") || !value("message") || !value("consent") || (isEmployer && !value("company"))) { setError(content.validation); return; }
    const citizenshipLabel = content.citizenshipOptions.find((item) => item.value && item.value === value("citizenship"))?.label;
    const situationLabel = situationOptions.find((item) => item.value && item.value === value("situation"))?.label;
    if ((!isEmployer && !citizenshipLabel) || (value("citizenship") && !citizenshipLabel) || !situationLabel) { setError(content.validation); return; }
    const lines = [subject, "", `${audienceCopy.roleLabel}: ${audience === "employer" ? audienceCopy.employerLabel : audienceCopy.workerLabel}`];
    if (isEmployer) lines.push(`${audienceCopy.company}: ${value("company")}`);
    lines.push(`${isEmployer ? audienceCopy.employerContactName : content.name}: ${value("name")}`);
    if (citizenshipLabel) lines.push(`${isEmployer ? audienceCopy.employerCitizenship : content.citizenship}: ${citizenshipLabel}`);
    lines.push(`${content.situation}: ${situationLabel}`);
    if (value("email")) lines.push(`${content.email}: ${value("email")}`);
    lines.push("", value("message"));
    setMessage(lines.join("\n"));
    setError("");
    requestAnimationFrame(() => {
      const review = resultRef.current;
      if (!review) return;
      review.focus({ preventScroll: true });
      review.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }

  return <div className="inquiry-card">
    <noscript><p>{copy.javascriptRequired}</p></noscript>
    <form ref={formRef} onSubmit={prepare} hidden={message !== null}>
      <fieldset className="form-fields" disabled={!interactive}>
      {isEmployer && <p className="audience-role-note">{audienceCopy.roleLabel}: {audienceCopy.employerLabel}</p>}
        <div className="form-grid">
          {isEmployer && <label className="full-width">{audienceCopy.company}<span aria-hidden="true"> *</span><input name="company" autoComplete="organization" placeholder={audienceCopy.companyPlaceholder} value={fields.company} onChange={(event) => setFields((current) => ({ ...current, company: event.target.value }))} required maxLength={160} /></label>}
          <label>{isEmployer ? audienceCopy.employerContactName : content.name}<span aria-hidden="true"> *</span><input name="name" autoComplete="name" placeholder={content.placeholders.name} value={fields.name} onChange={(event) => setFields((current) => ({ ...current, name: event.target.value }))} required maxLength={100} /></label>
          <label>{content.email} <small>({copy.optional})</small><input name="email" type="email" autoComplete="email" placeholder={content.placeholders.email} value={fields.email} onChange={(event) => setFields((current) => ({ ...current, email: event.target.value }))} maxLength={180} /></label>
          <label>{isEmployer ? audienceCopy.employerCitizenship : content.citizenship}{isEmployer ? <small> ({copy.optional})</small> : <span aria-hidden="true"> *</span>}<select name="citizenship" value={citizenship} onChange={(event) => setCitizenship(event.target.value)} required={!isEmployer}>{content.citizenshipOptions.map((item) => <option key={item.value} value={item.value} disabled={!item.value && !isEmployer}>{isEmployer && !item.value ? audienceCopy.employerCitizenshipPlaceholder : item.label}</option>)}</select></label>
          <label>{content.situation}<span aria-hidden="true"> *</span><select name="situation" value={situation} onChange={(event) => setSituation(event.target.value as InquirySituation)} required>{situationOptions.map((item) => <option key={item.value} value={item.value} disabled={!item.value}>{item.label}</option>)}</select></label>
          <label className="full-width">{content.message}<span aria-hidden="true"> *</span><textarea name="message" placeholder={isEmployer ? audienceCopy.employerMessagePlaceholder : content.placeholders.message} value={fields.message} onChange={(event) => setFields((current) => ({ ...current, message: event.target.value }))} required maxLength={1800} rows={4} /></label>
        </div>
        <label className="consent"><input type="checkbox" name="consent" checked={consent} onChange={(event) => setConsent(event.target.checked)} required /><span>{content.consent} <Link href={`/${market}/privatnost`} target="_blank" rel="noopener noreferrer">{copy.privacyTitle}<span className="sr-only"> ↗</span></Link></span></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button button-dark form-submit" type="submit">{content.submit}<ArrowRight size={19} aria-hidden="true" /></button>
      <p className="form-footnote"><ShieldCheck size={14} aria-hidden="true" />{copy.prepareNote}</p>
      </fieldset>
    </form>
    <div hidden={message === null} ref={resultRef} tabIndex={-1} className="inquiry-review" aria-labelledby="review-title">
      <div className="review-check"><Check size={25} aria-hidden="true" /></div><h3 id="review-title">{copy.ready}</h3><p>{hasContactChannel ? copy.review : copy.placeholder}</p>
      <pre>{message}</pre>
      <div className="contact-options">
        {links.whatsapp ? <a className="button button-dark" href={links.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true" />{copy.whatsapp}<ArrowRight className="channel-arrow" size={17} aria-hidden="true" /></a> : <span className="button button-disabled" aria-disabled="true"><MessageCircle size={19} aria-hidden="true" />WhatsApp · {copy.soon}</span>}
        {links.email ? <a className="button button-outline" href={links.email}><Mail size={19} aria-hidden="true" />{copy.email}<ArrowRight className="channel-arrow" size={17} aria-hidden="true" /></a> : <span className="button button-disabled" aria-disabled="true"><Mail size={19} aria-hidden="true" />{copy.emailChannel} · {copy.soon}</span>}
      </div>
      {hasContactChannel && (!contacts.whatsapp || !contacts.email) && <p className="placeholder-note">{copy.partialPlaceholder}</p>}
      <button type="button" className="edit-button" onClick={() => { setMessage(null); requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus()); }}><Pencil size={14} aria-hidden="true" />{copy.edit}</button>
    </div>
  </div>;
}
