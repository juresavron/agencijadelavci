import type { AudienceKey } from "./audiences";
import type { MarketKey } from "./markets";

export type InquirySituation = "" | "work" | "permit" | "other";

interface AudienceInquiryCopy {
  workerLabel: string;
  employerLabel: string;
  roleLabel: string;
  company: string;
  companyPlaceholder: string;
  employerContactName: string;
  employerCitizenship: string;
  employerCitizenshipPlaceholder: string;
  employerMessagePlaceholder: string;
  employerSubject: string;
  employerHeading: string;
  employerIntro: string;
  employerSituationOptions: { value: InquirySituation; label: string }[];
}

export const audienceInquiryCopy: Record<MarketKey, AudienceInquiryCopy> = {
  ba: {
    workerLabel: "Radnik",
    employerLabel: "Poslodavac",
    roleLabel: "Upit šalje",
    company: "Naziv firme",
    companyPlaceholder: "Naziv vaše firme",
    employerContactName: "Kontakt osoba",
    employerCitizenship: "Planirano državljanstvo radnika",
    employerCitizenshipPlaceholder: "Još nije poznato",
    employerMessagePlaceholder: "Npr. naša firma u Sloveniji planira zaposliti radnika iz BiH. Trebamo smjernice o dozvoli i dokumentaciji. Ne navodite lične podatke radnika.",
    employerSubject: "Upit poslodavca za podršku u Sloveniji",
    employerHeading: "Podrška za vašu firmu i radnike.",
    employerIntro: "Navedite firmu i ukratko opišite potrebnu podršku, bez slanja dokumenata ili ličnih podataka radnika.",
    employerSituationOptions: [
      { value: "", label: "Odaberite temu" },
      { value: "permit", label: "Dozvole za radnike" },
      { value: "work", label: "Priprema dokumentacije" },
      { value: "other", label: "Drugo pitanje" },
    ],
  },
  rs: {
    workerLabel: "Radnik",
    employerLabel: "Poslodavac",
    roleLabel: "Upit šalje",
    company: "Naziv firme",
    companyPlaceholder: "Naziv vaše firme",
    employerContactName: "Kontakt osoba",
    employerCitizenship: "Planirano državljanstvo radnika",
    employerCitizenshipPlaceholder: "Još nije poznato",
    employerMessagePlaceholder: "Npr. naša firma u Sloveniji planira da zaposli radnika iz Srbije. Potrebne su nam smernice o dozvoli i dokumentaciji. Ne navodite lične podatke radnika.",
    employerSubject: "Upit poslodavca za podršku u Sloveniji",
    employerHeading: "Podrška za vašu firmu i radnike.",
    employerIntro: "Navedite firmu i ukratko opišite potrebnu podršku, bez slanja dokumenata ili ličnih podataka radnika.",
    employerSituationOptions: [
      { value: "", label: "Izaberite temu" },
      { value: "permit", label: "Dozvole za radnike" },
      { value: "work", label: "Priprema dokumentacije" },
      { value: "other", label: "Drugo pitanje" },
    ],
  },
  si: {
    workerLabel: "Delavec",
    employerLabel: "Delodajalec",
    roleLabel: "Povpraševanje pošilja",
    company: "Naziv podjetja",
    companyPlaceholder: "Naziv vašega podjetja",
    employerContactName: "Kontaktna oseba",
    employerCitizenship: "Predvideno državljanstvo delavca",
    employerCitizenshipPlaceholder: "Še ni znano",
    employerMessagePlaceholder: "Npr. naše podjetje namerava zaposliti delavca iz BiH. Potrebujemo usmeritve glede dovoljenja in dokumentacije. Ne navajajte osebnih podatkov delavca.",
    employerSubject: "Povpraševanje delodajalca za podporo v Sloveniji",
    employerHeading: "Podpora za vaše podjetje in delavce.",
    employerIntro: "Navedite podjetje in na kratko opišite potrebno podporo, brez pošiljanja dokumentov ali osebnih podatkov delavcev.",
    employerSituationOptions: [
      { value: "", label: "Izberite temo" },
      { value: "permit", label: "Dovoljenja za delavce" },
      { value: "work", label: "Priprava dokumentacije" },
      { value: "other", label: "Drugo vprašanje" },
    ],
  },
};

export function inquiryAudienceLabel(market: MarketKey, audience: AudienceKey) {
  const copy = audienceInquiryCopy[market];
  return audience === "worker" ? copy.workerLabel : copy.employerLabel;
}
