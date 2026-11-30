import type { InquirySituation } from "./audience-inquiry";
import type { MarketKey } from "./markets";

export type InquiryField = "company" | "name" | "email" | "citizenship" | "situation" | "message" | "consent";

export interface InquiryExperienceCopy {
  requiredNote: string;
  availabilityNotice: string;
  workerGuidance: Record<InquirySituation, { hint: string; placeholder: string }>;
  employerMessageHint: string;
  errors: Record<InquiryField, string>;
  errorSummaryTitle: string;
  copyAction: string;
  copied: string;
  copyFailed: string;
  consentBeforePrivacy: string;
  consentPrivacyLink: string;
  consentAfterPrivacy: string;
  newTabHint: string;
}

export const inquiryExperienceCopy: Record<MarketKey, InquiryExperienceCopy> = {
  ba: {
    requiredNote: "Obavezna polja su označena sa *.",
    availabilityNotice: "Kontakti su u pripremi. Upit možete pripremiti i kopirati.",
    workerGuidance: {
      "": {
        hint: "Navedite gdje ste sada, svoje iskustvo i pitanje. Ne šaljite dokumente ni njihove brojeve.",
        placeholder: "Trenutno živim u… Imam iskustvo u… Zanima me…",
      },
      work: {
        hint: "Navedite gdje ste sada i kakav posao tražite. Ne šaljite dokumente ni njihove brojeve.",
        placeholder: "Živim u… Tražim posao kao… Zanima me kako se pripremiti za rad u Sloveniji.",
      },
      permit: {
        hint: "Opišite dogovor s poslodavcem i pitanje o dozvoli. Ne šaljite dokumente ni njihove brojeve.",
        placeholder: "S poslodavcem dogovaram posao… Trenutno sam u… Treba mi objašnjenje za…",
      },
      other: {
        hint: "Ukratko opišite pitanje o radu ili boravku. Ne šaljite dokumente ni njihove brojeve.",
        placeholder: "Moje pitanje je… Trenutno se nalazim u…",
      },
    },
    employerMessageHint: "Navedite firmu, planirano radno mjesto i pitanje o postupku. Ne šaljite dokumente ni lične podatke kandidata.",
    errors: {
      company: "Unesite naziv firme.",
      name: "Unesite ime i prezime.",
      email: "Unesite ispravnu e-mail adresu ili ostavite polje prazno.",
      citizenship: "Odaberite državljanstvo.",
      situation: "Odaberite temu upita.",
      message: "Ukratko opišite kakvu pomoć trebate.",
      consent: "Potvrdite saglasnost za kontakt i da ste pročitali obavijest o privatnosti.",
    },
    errorSummaryTitle: "Provjerite označena polja.",
    copyAction: "Kopiraj upit",
    copied: "Upit je kopiran.",
    copyFailed: "Poruka je označena. Kopirajte je ručno.",
    consentBeforePrivacy: "Saglasan/na sam da se moji podaci koriste za odgovor na ovaj upit. Pročitao/la sam ",
    consentPrivacyLink: "obavijest o privatnosti",
    consentAfterPrivacy: ".",
    newTabHint: "(otvara se u novoj kartici)",
  },
  rs: {
    requiredNote: "Obavezna polja su označena sa *.",
    availabilityNotice: "Kontakti su u pripremi. Upit možete pripremiti i kopirati.",
    workerGuidance: {
      "": {
        hint: "Navedite gde ste sada, svoje iskustvo i pitanje. Ne šaljite dokumente ni njihove brojeve.",
        placeholder: "Trenutno živim u… Imam iskustvo u… Zanima me…",
      },
      work: {
        hint: "Navedite gde ste sada i kakav posao tražite. Ne šaljite dokumente ni njihove brojeve.",
        placeholder: "Živim u… Tražim posao kao… Zanima me kako da se pripremim za rad u Sloveniji.",
      },
      permit: {
        hint: "Opišite dogovor s poslodavcem i pitanje o dozvoli. Ne šaljite dokumente ni njihove brojeve.",
        placeholder: "S poslodavcem dogovaram posao… Trenutno sam u… Potrebno mi je objašnjenje za…",
      },
      other: {
        hint: "Ukratko opišite pitanje o radu ili boravku. Ne šaljite dokumente ni njihove brojeve.",
        placeholder: "Moje pitanje je… Trenutno se nalazim u…",
      },
    },
    employerMessageHint: "Navedite firmu, planirano radno mesto i pitanje o postupku. Ne šaljite dokumente ni lične podatke kandidata.",
    errors: {
      company: "Unesite naziv firme.",
      name: "Unesite ime i prezime.",
      email: "Unesite ispravnu imejl adresu ili ostavite polje prazno.",
      citizenship: "Izaberite državljanstvo.",
      situation: "Izaberite temu upita.",
      message: "Ukratko opišite kakva vam je pomoć potrebna.",
      consent: "Potvrdite saglasnost za kontakt i da ste pročitali obaveštenje o privatnosti.",
    },
    errorSummaryTitle: "Proverite označena polja.",
    copyAction: "Kopiraj upit",
    copied: "Upit je kopiran.",
    copyFailed: "Poruka je označena. Kopirajte je ručno.",
    consentBeforePrivacy: "Saglasan/na sam da se moji podaci koriste za odgovor na ovaj upit. Pročitao/la sam ",
    consentPrivacyLink: "obaveštenje o privatnosti",
    consentAfterPrivacy: ".",
    newTabHint: "(otvara se u novoj kartici)",
  },
  si: {
    requiredNote: "Polja z * so obvezna.",
    availabilityNotice: "Kontakti so v pripravi. Povpraševanje lahko pripravite in kopirate.",
    workerGuidance: {
      "": {
        hint: "Navedite, kje ste zdaj, svoje izkušnje in vprašanje. Ne pošiljajte dokumentov ali njihovih številk.",
        placeholder: "Trenutno živim v… Imam izkušnje z… Zanima me…",
      },
      work: {
        hint: "Navedite, kje ste zdaj in kakšno delo iščete. Ne pošiljajte dokumentov ali njihovih številk.",
        placeholder: "Živim v… Iščem delo kot… Zanima me, kako se pripraviti na delo v Sloveniji.",
      },
      permit: {
        hint: "Opišite dogovor z delodajalcem in vprašanje o dovoljenju. Ne pošiljajte dokumentov ali njihovih številk.",
        placeholder: "Z delodajalcem se dogovarjam za delo… Trenutno sem v… Potrebujem pojasnilo glede…",
      },
      other: {
        hint: "Na kratko opišite vprašanje o delu ali prebivanju. Ne pošiljajte dokumentov ali njihovih številk.",
        placeholder: "Moje vprašanje je… Trenutno sem v…",
      },
    },
    employerMessageHint: "Navedite podjetje, načrtovano delovno mesto in vprašanje o postopku. Ne pošiljajte dokumentov ali osebnih podatkov kandidatov.",
    errors: {
      company: "Vnesite naziv podjetja.",
      name: "Vnesite ime in priimek.",
      email: "Vnesite veljaven e-poštni naslov ali pustite polje prazno.",
      citizenship: "Izberite državljanstvo.",
      situation: "Izberite temo povpraševanja.",
      message: "Na kratko opišite, kakšno pomoč potrebujete.",
      consent: "Potrdite soglasje za stik in da ste prebrali obvestilo o zasebnosti.",
    },
    errorSummaryTitle: "Preverite označena polja.",
    copyAction: "Kopiraj povpraševanje",
    copied: "Povpraševanje je kopirano.",
    copyFailed: "Sporočilo je označeno. Kopirajte ga ročno.",
    consentBeforePrivacy: "Soglašam z uporabo svojih podatkov za odgovor na to povpraševanje. Prebral/a sem ",
    consentPrivacyLink: "obvestilo o zasebnosti",
    consentAfterPrivacy: ".",
    newTabHint: "(odpre se v novem zavihku)",
  },
};
