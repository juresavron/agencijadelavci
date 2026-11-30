import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "./site-link";
import { ArrowRight, Check, Copy, Mail, MessageCircle, Pencil, ShieldCheck } from "lucide-react";
import { markets, type MarketKey } from "@/lib/markets";
import { ui } from "@/lib/interface";
import { contactLinks, type ContactConfig } from "@/lib/contact";
import type { AudienceKey } from "@/lib/audiences";
import { audienceInquiryCopy, type InquirySituation } from "@/lib/audience-inquiry";
import { inquiryExperienceCopy, type InquiryField } from "@/lib/inquiry-experience";
import "@/styles/inquiry-experience.css";

export function InquiryForm({ market, contacts, initialSituation = "", initialAudience, onReviewChange }: { market: MarketKey; contacts: ContactConfig; initialSituation?: "" | "work" | "permit"; initialAudience?: AudienceKey; onReviewChange: (reviewing: boolean) => void }) {
  const content = markets[market].contact.form;
  const copy = ui[market];
  const audienceCopy = audienceInquiryCopy[market];
  const experience = inquiryExperienceCopy[market];
  const workerCitizenship = market === "rs" ? "RS" : market === "ba" ? "BA" : "";
  const [message, setMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<InquiryField[]>([]);
  const [attempted, setAttempted] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copying" | "copied" | "manual">("idle");
  const [interactive, setInteractive] = useState(false);
  const audience: AudienceKey = initialAudience ?? "worker";
  const [citizenship, setCitizenship] = useState(audience === "worker" ? workerCitizenship : "");
  const [situation, setSituation] = useState<InquirySituation>(initialAudience === "employer" ? "" : initialSituation);
  const [fields, setFields] = useState({ name: "", email: "", company: "", message: "" });
  const [consent, setConsent] = useState(false);
  useEffect(() => setInteractive(true), []);
  const resultRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const draftRef = useRef<HTMLPreElement>(null);
  const copyAttempt = useRef(0);
  const isEmployer = audience === "employer";
  const subject = isEmployer ? audienceCopy.employerSubject : copy.messageTitle;
  const links = contactLinks(contacts, subject, message ?? "");
  const hasContactChannel = Boolean(contacts.whatsapp || contacts.email);
  const situationOptions = isEmployer ? audienceCopy.employerSituationOptions : content.situationOptions;
  const guidance = experience.workerGuidance[situation];
  const fieldId = (field: InquiryField) => `inquiry-${field}`;
  const errorId = (field: InquiryField) => `${fieldId(field)}-error`;

  function fieldAccessibility(field: InquiryField, hint?: string) {
    return {
      id: fieldId(field),
      "aria-labelledby": `${fieldId(field)}-label`,
      "aria-invalid": errors.includes(field) ? true as const : undefined,
      "aria-describedby": [hint, errors.includes(field) ? errorId(field) : ""].filter(Boolean).join(" ") || undefined,
    };
  }

  function fieldError(field: InquiryField) {
    return errors.includes(field) ? <span className="field-error" id={errorId(field)}>{experience.errors[field]}</span> : null;
  }

  function findErrors(form: HTMLFormElement): InquiryField[] {
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const invalid: InquiryField[] = [];
    if (isEmployer && (!value("company") || value("company").length > 160)) invalid.push("company");
    if (!value("name") || value("name").length > 100) invalid.push("name");
    const email = form.elements.namedItem("email") as HTMLInputElement;
    if (!email.validity.valid || value("email").length > 180) invalid.push("email");
    const validCitizenship = content.citizenshipOptions.some((item) => item.value && item.value === value("citizenship"));
    if ((!isEmployer || value("citizenship")) && !validCitizenship) invalid.push("citizenship");
    if (!situationOptions.some((item) => item.value && item.value === value("situation"))) invalid.push("situation");
    if (!value("message") || value("message").length > 1800) invalid.push("message");
    if (!data.get("consent")) invalid.push("consent");
    return invalid;
  }

  function focusField(field: InquiryField) {
    const control = formRef.current?.elements.namedItem(field);
    if (!(control instanceof HTMLElement)) return;
    control.focus({ preventScroll: true });
    control.closest("label")?.scrollIntoView({ block: "center", behavior: "instant" });
  }

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const invalid = findErrors(event.currentTarget);
    setAttempted(true);
    setErrors(invalid);
    if (invalid.length) {
      requestAnimationFrame(() => focusField(invalid[0]));
      return;
    }
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const citizenshipLabel = content.citizenshipOptions.find((item) => item.value && item.value === value("citizenship"))?.label;
    const situationLabel = situationOptions.find((item) => item.value && item.value === value("situation"))?.label;
    const lines = [subject, "", `${audienceCopy.roleLabel}: ${audience === "employer" ? audienceCopy.employerLabel : audienceCopy.workerLabel}`];
    if (isEmployer) lines.push(`${audienceCopy.company}: ${value("company")}`);
    lines.push(`${isEmployer ? audienceCopy.employerContactName : content.name}: ${value("name")}`);
    if (citizenshipLabel) lines.push(`${isEmployer ? audienceCopy.employerCitizenship : content.citizenship}: ${citizenshipLabel}`);
    lines.push(`${content.situation}: ${situationLabel}`);
    if (value("email")) lines.push(`${content.email}: ${value("email")}`);
    lines.push("", value("message"));
    setMessage(lines.join("\n"));
    onReviewChange(true);
    setCopyStatus("idle");
    copyAttempt.current += 1;
    requestAnimationFrame(() => {
      const review = resultRef.current;
      if (!review) return;
      review.focus({ preventScroll: true });
      review.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }

  async function copyDraft() {
    if (message === null) return;
    const attempt = ++copyAttempt.current;
    setCopyStatus("copying");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(message);
      if (attempt === copyAttempt.current) setCopyStatus("copied");
    } catch {
      if (attempt !== copyAttempt.current) return;
      const draft = draftRef.current;
      if (draft) {
        draft.focus({ preventScroll: true });
        const range = document.createRange();
        range.selectNodeContents(draft);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setCopyStatus("manual");
    }
  }

  function editDraft() {
    copyAttempt.current += 1;
    setCopyStatus("idle");
    setMessage(null);
    onReviewChange(false);
    requestAnimationFrame(() => focusField(isEmployer ? "company" : "name"));
  }

  return <div className="inquiry-card">
    <noscript><p>{copy.javascriptRequired}</p></noscript>
    <form ref={formRef} onSubmit={prepare} noValidate hidden={message !== null} onChange={(event) => { if (attempted) setErrors(findErrors(event.currentTarget)); }}>
      <fieldset className="form-fields" disabled={!interactive}>
      {isEmployer && <p className="audience-role-note">{audienceCopy.roleLabel}: {audienceCopy.employerLabel}</p>}
      <p className="inquiry-required-note">{experience.requiredNote}</p>
      {errors.length > 0 && <div className="inquiry-errors"><p className="form-error" role="alert">{content.validation}</p><ul aria-label={experience.errorSummaryTitle}>{errors.map((field) => <li key={field}><a href={`#${fieldId(field)}`} onClick={(event) => { event.preventDefault(); focusField(field); }}>{experience.errors[field]}</a></li>)}</ul></div>}
        <div className="form-grid">
          {isEmployer && <label className="full-width"><span className="field-label" id="inquiry-company-label">{audienceCopy.company}<span aria-hidden="true"> *</span></span><input {...fieldAccessibility("company")} name="company" autoComplete="organization" placeholder={audienceCopy.companyPlaceholder} value={fields.company} onChange={(event) => setFields((current) => ({ ...current, company: event.target.value }))} required maxLength={160} />{fieldError("company")}</label>}
          <label><span className="field-label" id="inquiry-name-label">{isEmployer ? audienceCopy.employerContactName : content.name}<span aria-hidden="true"> *</span></span><input {...fieldAccessibility("name")} name="name" autoComplete="name" placeholder={content.placeholders.name} value={fields.name} onChange={(event) => setFields((current) => ({ ...current, name: event.target.value }))} required maxLength={100} />{fieldError("name")}</label>
          <label><span className="field-label" id="inquiry-email-label">{content.email} <small>({copy.optional})</small></span><input {...fieldAccessibility("email")} name="email" type="email" autoComplete="email" placeholder={content.placeholders.email} value={fields.email} onChange={(event) => setFields((current) => ({ ...current, email: event.target.value }))} maxLength={180} />{fieldError("email")}</label>
          <label><span className="field-label" id="inquiry-citizenship-label">{isEmployer ? audienceCopy.employerCitizenship : content.citizenship}{isEmployer ? <small> ({copy.optional})</small> : <span aria-hidden="true"> *</span>}</span><select {...fieldAccessibility("citizenship")} name="citizenship" value={citizenship} onChange={(event) => setCitizenship(event.target.value)} required={!isEmployer}>{content.citizenshipOptions.map((item) => <option key={item.value} value={item.value} disabled={!item.value && !isEmployer}>{isEmployer && !item.value ? audienceCopy.employerCitizenshipPlaceholder : item.label}</option>)}</select>{fieldError("citizenship")}</label>
          <label><span className="field-label" id="inquiry-situation-label">{content.situation}<span aria-hidden="true"> *</span></span><select {...fieldAccessibility("situation")} name="situation" value={situation} onChange={(event) => setSituation(event.target.value as InquirySituation)} required>{situationOptions.map((item) => <option key={item.value} value={item.value} disabled={!item.value}>{item.label}</option>)}</select>{fieldError("situation")}</label>
          <label className="full-width"><span className="field-label" id="inquiry-message-label">{content.message}<span aria-hidden="true"> *</span></span><textarea {...fieldAccessibility("message", "inquiry-message-hint")} name="message" placeholder={isEmployer ? audienceCopy.employerMessagePlaceholder : guidance.placeholder} value={fields.message} onChange={(event) => setFields((current) => ({ ...current, message: event.target.value }))} required maxLength={1800} rows={4} /><span className="field-hint" id="inquiry-message-hint">{isEmployer ? experience.employerMessageHint : guidance.hint}</span>{fieldError("message")}</label>
        </div>
        <label className="consent"><input {...fieldAccessibility("consent")} type="checkbox" name="consent" checked={consent} onChange={(event) => setConsent(event.target.checked)} required /><span><span id="inquiry-consent-label">{experience.consentBeforePrivacy}<Link href={`/${market}/privatnost`} target="_blank" rel="noopener noreferrer">{experience.consentPrivacyLink}<span className="sr-only"> {experience.newTabHint}</span></Link>{experience.consentAfterPrivacy}</span>{fieldError("consent")}</span></label>
      <button className="button button-dark form-submit" type="submit">{content.submit}<ArrowRight size={19} aria-hidden="true" /></button>
      <p className="form-footnote"><ShieldCheck size={14} aria-hidden="true" />{copy.prepareNote}</p>
      </fieldset>
    </form>
    <div hidden={message === null} ref={resultRef} tabIndex={-1} className="inquiry-review" aria-labelledby="review-title">
      <div className="inquiry-review-heading"><span className="review-check"><Check size={22} aria-hidden="true" /></span><h1 id="review-title">{copy.ready}</h1></div><p>{hasContactChannel ? copy.review : copy.placeholder}</p>
      <pre id="inquiry-draft" ref={draftRef} tabIndex={-1}>{message}</pre>
      <div className="inquiry-review-actions"><button type="button" className={`button ${hasContactChannel ? "button-outline" : "button-dark"} copy-inquiry`} onClick={copyDraft} disabled={copyStatus === "copying"}><Copy size={17} aria-hidden="true" />{experience.copyAction}</button><button type="button" className="edit-button" onClick={editDraft}><Pencil size={14} aria-hidden="true" />{copy.edit}</button></div>
      <p className="copy-status" role="status" aria-atomic="true">{copyStatus === "copied" ? experience.copied : copyStatus === "manual" ? experience.copyFailed : ""}</p>
      {hasContactChannel && <div className="contact-options">
        {links.whatsapp && <a className="button button-dark" href={links.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true" />{copy.whatsapp}<ArrowRight className="channel-arrow" size={17} aria-hidden="true" /></a>}
        {links.email && <a className="button button-outline" href={links.email}><Mail size={19} aria-hidden="true" />{copy.email}<ArrowRight className="channel-arrow" size={17} aria-hidden="true" /></a>}
      </div>}
      {hasContactChannel && (!contacts.whatsapp || !contacts.email) && <p className="placeholder-note">{copy.partialPlaceholder}</p>}
    </div>
  </div>;
}
