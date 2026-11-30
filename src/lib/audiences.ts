import type { MarketKey } from "./markets";

export const audienceKeys = ["worker", "employer"] as const;
export type AudienceKey = (typeof audienceKeys)[number];

export const audienceSlugs: Record<MarketKey, Record<AudienceKey, string>> = {
  ba: { worker: "", employer: "poslodavci" },
  rs: { worker: "", employer: "poslodavci" },
  si: { worker: "", employer: "delodajalci" },
};

export function audiencePath(market: MarketKey, audience: AudienceKey): string {
  return audience === "worker" ? `/${market}` : `/${market}/${audienceSlugs[market].employer}`;
}

export function getAudience(market: MarketKey, slug: string): "employer" | undefined {
  return slug === audienceSlugs[market].employer ? "employer" : undefined;
}

type AudienceQuestion = { question: string; answer: string };

export interface AudiencePageCopy {
  label: string;
  title: string;
  description: string;
  intro: string;
  needsTitle: string;
  needs: [string, string, string];
  prepareTitle: string;
  prepare: [string, string, string];
  cta: string;
  faq: [AudienceQuestion, AudienceQuestion];
}

export interface AudienceMarketCopy {
  workerLabel: string;
  employerLabel: string;
  pages: { employer: AudiencePageCopy };
}

export const audienceCopy: Record<MarketKey, AudienceMarketCopy> = {
  "ba": {
    "workerLabel": "Za radnike",
    "employerLabel": "Za poslodavce",
    "pages": {
      "employer": {
        "label": "Za poslodavce",
        "title": "Zapošljavate radnika u Sloveniji?",
        "description": "Podrška za razumijevanje uslova, dokumentacije i postupka za kandidata kojeg već imate.",
        "intro": "Ako ste odabrali kandidata za rad u Sloveniji, pomažemo vam razumjeti naredne korake za rad i boravak. Polazimo od planiranog radnog mjesta, državljanstva i trenutnog statusa radnika.",
        "needsTitle": "S čim vam pomažemo",
        "needs": [
          "Razjasniti uslove za planirano zaposlenje prema situaciji kandidata.",
          "Razumjeti postupak za radnu dozvolu i boravak.",
          "Dobiti smjernice za pripremu potrebne dokumentacije."
        ],
        "prepareTitle": "Za prvi upit pripremite",
        "prepare": [
          "Naziv firme i planirano radno mjesto u Sloveniji.",
          "Državljanstvo kandidata i zemlju u kojoj se trenutno nalazi.",
          "Kratak opis dogovora i pitanja, bez dokumenata ili ličnih brojeva."
        ],
        "cta": "Zatražite podršku za poslodavca",
        "faq": [
          {
            "question": "Trebamo li već imati kandidata?",
            "answer": "Da. Ova podrška odnosi se na postupak za kandidata kojeg ste već odabrali. Za prvi razgovor navedite planirano radno mjesto, državljanstvo kandidata i ono što želite razjasniti."
          },
          {
            "question": "Možemo li unaprijed znati trajanje postupka?",
            "answer": "Trajanje zavisi od slučaja, dokumentacije i nadležnih organa. Najprije razjašnjavamo okolnosti i obim potrebne podrške. Ne obećavamo određeni rok, odobrenje dozvole ili datum početka rada."
          }
        ]
      }
    }
  },
  "rs": {
    "workerLabel": "Za radnike",
    "employerLabel": "Za poslodavce",
    "pages": {
      "employer": {
        "label": "Za poslodavce",
        "title": "Zapošljavate radnika u Sloveniji?",
        "description": "Podrška za razumevanje uslova, dokumentacije i postupka za kandidata kojeg već imate.",
        "intro": "Ako ste odabrali kandidata za rad u Sloveniji, pomažemo vam da razumete naredne korake za rad i boravak. Polazimo od planiranog radnog mesta, državljanstva i trenutnog statusa radnika.",
        "needsTitle": "Kako vam pomažemo",
        "needs": [
          "Razjasniti uslove za planirano zaposlenje prema situaciji kandidata.",
          "Razumeti postupak za radnu dozvolu i boravak.",
          "Dobiti smernice za pripremu potrebne dokumentacije."
        ],
        "prepareTitle": "Za prvi upit pripremite",
        "prepare": [
          "Naziv firme i planirano radno mesto u Sloveniji.",
          "Državljanstvo kandidata i zemlju u kojoj se trenutno nalazi.",
          "Kratak opis dogovora i pitanja, bez dokumenata ili ličnih brojeva."
        ],
        "cta": "Zatražite podršku za poslodavca",
        "faq": [
          {
            "question": "Da li moramo već da imamo kandidata?",
            "answer": "Da. Ova podrška odnosi se na postupak za kandidata kojeg ste već odabrali. Za prvi razgovor navedite planirano radno mesto, državljanstvo kandidata i ono što želite da razjasnite."
          },
          {
            "question": "Možemo li unapred da znamo trajanje postupka?",
            "answer": "Trajanje zavisi od slučaja, dokumentacije i nadležnih organa. Najpre razjašnjavamo okolnosti i obim potrebne podrške. Ne obećavamo određeni rok, odobrenje dozvole ili datum početka rada."
          }
        ]
      }
    }
  },
  "si": {
    "workerLabel": "Za delavce",
    "employerLabel": "Za delodajalce",
    "pages": {
      "employer": {
        "label": "Za delodajalce",
        "title": "Zaposlujete tujega delavca?",
        "description": "Podpora pri razumevanju pogojev, dokumentacije in postopka za kandidata, ki ste ga že izbrali.",
        "intro": "Če ste že izbrali kandidata za delo v Sloveniji, vam pomagamo razumeti nadaljnje korake za delo in prebivanje. Izhajamo iz načrtovanega delovnega mesta, državljanstva in trenutnega statusa delavca.",
        "needsTitle": "Kako vam pomagamo",
        "needs": [
          "Razjasniti pogoje za načrtovano zaposlitev glede na okoliščine kandidata.",
          "Razumeti postopek za dovoljenje za delo in prebivanje.",
          "Pridobiti usmeritve za pripravo potrebne dokumentacije."
        ],
        "prepareTitle": "Za prvo povpraševanje pripravite",
        "prepare": [
          "Naziv podjetja in načrtovano delovno mesto v Sloveniji.",
          "Državljanstvo kandidata in državo, v kateri se trenutno nahaja.",
          "Kratek opis dogovora in vprašanj brez dokumentov ali osebnih identifikacijskih številk."
        ],
        "cta": "Zaprosite za podporo delodajalcu",
        "faq": [
          {
            "question": "Ali moramo kandidata že imeti?",
            "answer": "Da. Ta podpora se nanaša na postopek za kandidata, ki ste ga že izbrali. Za prvi pogovor navedite načrtovano delovno mesto, državljanstvo kandidata in vprašanja, ki jih želite razjasniti."
          },
          {
            "question": "Ali lahko vnaprej vemo, kako dolgo bo trajal postopek?",
            "answer": "Trajanje je odvisno od primera, dokumentacije in pristojnih organov. Najprej razjasnimo okoliščine in obseg potrebne podpore. Ne zagotavljamo določenega roka, odobritve dovoljenja ali datuma začetka dela."
          }
        ]
      }
    }
  }
};
