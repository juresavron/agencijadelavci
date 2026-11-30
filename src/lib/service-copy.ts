import type { MarketKey } from "./markets";

type ServicePoint = { title: string; description: string };
type ServiceRow = { label: string; value: string };

export interface ServiceCopy {
  label: string;
  title: string;
  description: string;
  items: [ServicePoint, ServicePoint, ServicePoint];
  cta: string;
  visualLabel: string;
  visualHeading: string;
  visualRows: [ServiceRow, ServiceRow, ServiceRow];
  visualNote: string;
}

export const serviceCopy: Record<MarketKey, ServiceCopy> = {
  ba: {
    label: "Kako pomažemo",
    title: "Šta obuhvata naša pomoć?",
    description: "Jasne smjernice za rad i boravak u Sloveniji.",
    items: [
      {
        title: "Rad i boravak",
        description: "Objašnjavamo postupak za radnu dozvolu i boravak u Sloveniji.",
      },
      {
        title: "Smjernice za dokumentaciju",
        description: "Usmjeravamo vas pri pripremi dokumentacije potrebne za vaš slučaj.",
      },
      {
        title: "Vaše okolnosti",
        description: "Razjašnjavamo korake prema državljanstvu i tome imate li već poslodavca.",
      },
    ],
    cta: "Pitajte za podršku",
    visualLabel: "Pregled podrške za rad u Sloveniji",
    visualHeading: "Rad i boravak",
    visualRows: [
      { label: "Postupak", value: "Jasna objašnjenja" },
      { label: "Dokumentacija", value: "Smjernice za pripremu" },
      { label: "Vaša situacija", value: "Državljanstvo i poslodavac" },
    ],
    visualNote: "Teme koje razjašnjavamo zajedno.",
  },
  rs: {
    label: "Kako pomažemo",
    title: "Šta obuhvata naša pomoć?",
    description: "Jasne smernice za rad i boravak u Sloveniji.",
    items: [
      {
        title: "Rad i boravak",
        description: "Objašnjavamo postupak za radnu dozvolu i boravak u Sloveniji.",
      },
      {
        title: "Smernice za dokumentaciju",
        description: "Usmeravamo vas pri pripremi dokumentacije potrebne za vaš slučaj.",
      },
      {
        title: "Vaše okolnosti",
        description: "Razjašnjavamo korake prema državljanstvu i tome da li već imate poslodavca.",
      },
    ],
    cta: "Pitajte za podršku",
    visualLabel: "Pregled podrške za rad u Sloveniji",
    visualHeading: "Rad i boravak",
    visualRows: [
      { label: "Postupak", value: "Jasna objašnjenja" },
      { label: "Dokumentacija", value: "Smernice za pripremu" },
      { label: "Vaša situacija", value: "Državljanstvo i poslodavac" },
    ],
    visualNote: "Teme koje razjašnjavamo zajedno.",
  },
  si: {
    label: "Kako pomagamo",
    title: "Kaj obsega naša pomoč?",
    description: "Jasne usmeritve za delo in prebivanje v Sloveniji.",
    items: [
      {
        title: "Delo in prebivanje",
        description: "Pojasnimo postopek za dovoljenje za delo in prebivanje v Sloveniji.",
      },
      {
        title: "Usmeritve za dokumentacijo",
        description: "Usmerimo vas pri pripravi dokumentacije, potrebne za vaš primer.",
      },
      {
        title: "Vaše okoliščine",
        description: "Razjasnimo korake glede na državljanstvo in to, ali delodajalca že imate.",
      },
    ],
    cta: "Zaprosite za pomoč",
    visualLabel: "Pregled podpore pri delu v Sloveniji",
    visualHeading: "Delo in prebivanje",
    visualRows: [
      { label: "Postopek", value: "Jasna pojasnila" },
      { label: "Dokumentacija", value: "Usmeritve za pripravo" },
      { label: "Vaše okoliščine", value: "Državljanstvo in delodajalec" },
    ],
    visualNote: "Teme, ki jih razjasnimo skupaj.",
  },
};
