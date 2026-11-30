import type { MarketKey } from "./markets";

type TextItem = { title: string; description: string };
type ServiceTab = TextItem & { label: string };

export interface DesignCopy {
  about: {
    label: string;
    title: string;
    introLead: string;
    introMuted: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    note: string;
  };
  dualServices: { tabs: [ServiceTab, ServiceTab] };
  pathway: {
    label: string;
    title: string;
    description: string;
    items: [TextItem, TextItem, TextItem];
  };
  situation: {
    label: string;
    title: string;
    items: [
      TextItem & { cta: string; value: "work" },
      TextItem & { cta: string; value: "permit" },
    ];
  };
  support: {
    label: string;
    title: string;
    items: [TextItem, TextItem, TextItem];
  };
  navigation: {
    services: string;
    about: string;
    process: string;
    faq: string;
    contact: string;
    servicesTitle: string;
    servicesDescription: string;
  };
  common: {
    slovenia: string;
    regionLine: string;
    languageNote: string;
    visualNote: string;
    scroll: string;
    exampleLabel: string;
    prepareLabel: string;
    documentsLabel: string;
    checklistLabel: string;
    progressLabel: string;
    consultation: string;
    contactAvailability: string;
    footerWordmark: string;
    openServiceMenu: string;
    closeServiceMenu: string;
  };
  footer: { title: string; description: string; cta: string };
}

export interface TraditionalCopy {
  eyebrow: string;
  heroWorkCta: string;
  heroPermitCta: string;
  languageHeading: string;
  servicesIntro: string;
  processIntro: string;
  contactIntro: string;
  photoCaption: string;
  reassurance3: [TextItem, TextItem, TextItem];
  menuPermit: string;
  menuWork: string;
  menuGuide: string;
  menuResources: string;
  resourcesIntro: string;
  resourceGuide: string;
  resourceFaq: string;
  resourcePrivacy: string;
  resourceFeatured: string;
  resourceFeaturedDescription: string;
  footerAbout: string;
  footerNavigation: string;
  footerMarkets: string;
  footerContact: string;
  supportEyebrow: string;
  supportTitle: string;
  supportDescription: string;
  supportBullets: [string, string, string];
  availabilityTitle: string;
}

export const traditionalCopy: Record<MarketKey, TraditionalCopy> = {
  ba: {
    eyebrow: "Podrška za radnike iz Bosne i Hercegovine",
    heroWorkCta: "Želim raditi u Sloveniji",
    heroPermitCta: "Treba mi pomoć s dozvolom",
    languageHeading: "Podrška na vašem jeziku",
    servicesIntro: "Pomažemo vam razumjeti uslove za rad i boravak u Sloveniji te pripremiti naredne korake prema vašoj situaciji.",
    processIntro: "Od prvog upita do dogovora o podršci: pregled vaših potreba, objašnjenje koraka i jasan dogovor prije početka usluge.",
    contactIntro: "Ukratko opišite svoju situaciju, bez slanja dokumenata ili osjetljivih podataka.",
    photoCaption: "Ilustracija savjetodavnog razgovora.",
    reassurance3: [
      { title: "Na bosanskom jeziku", description: "Postavite pitanja i dobijte objašnjenja na jeziku koji razumijete." },
      { title: "Prema vašoj situaciji", description: "Uzimamo u obzir vaše državljanstvo, trenutni status i dogovor s poslodavcem." },
      { title: "Jasni naredni koraci", description: "Razjasnite šta trebate pripremiti i kako izgleda postupak za vaš slučaj." },
    ],
    menuPermit: "Radna dozvola i boravak",
    menuWork: "Priprema za rad u Sloveniji",
    menuGuide: "Dokumentacija i postupak",
    menuResources: "Korisne informacije",
    resourcesIntro: "Pregledajte korake za početak, odgovore na česta pitanja i informacije o privatnosti.",
    resourceGuide: "Vodič za rad u Sloveniji",
    resourceFaq: "Česta pitanja",
    resourcePrivacy: "Privatnost",
    resourceFeatured: "Kako početi raditi u Sloveniji?",
    resourceFeaturedDescription: "Saznajte kako opisati svoju situaciju, razjasniti mogućnosti i dogovoriti potrebnu podršku.",
    footerAbout: "Podrška radnicima za radne dozvole, boravak i pripremu za rad u Sloveniji. Na bosanskom, srpskom i slovenskom jeziku.",
    footerNavigation: "Korisni linkovi",
    footerMarkets: "Jezici i tržišta",
    footerContact: "Kontakt",
    supportEyebrow: "Podrška za radnike",
    supportTitle: "Pomoć prema vašim potrebama.",
    supportDescription: "Bilo da već imate poslodavca ili tek planirate rad u Sloveniji, prvo razjašnjavamo vaš status i pitanja.",
    supportBullets: [
      "Pregled koraka za radnu dozvolu i boravak",
      "Smjernice za pripremu potrebne dokumentacije",
      "Razgovor na bosanskom o vašoj situaciji",
    ],
    availabilityTitle: "Kontakt podaci su u pripremi",
  },
  rs: {
    eyebrow: "Podrška za radnike iz Srbije",
    heroWorkCta: "Želim da radim u Sloveniji",
    heroPermitCta: "Potrebna mi je pomoć s dozvolom",
    languageHeading: "Podrška na vašem jeziku",
    servicesIntro: "Pomažemo vam da razumete uslove za rad i boravak u Sloveniji i pripremite naredne korake prema svojoj situaciji.",
    processIntro: "Od prvog upita do dogovora o podršci: pregled vaših potreba, objašnjenje koraka i jasan dogovor pre početka usluge.",
    contactIntro: "Ukratko opišite svoju situaciju, bez slanja dokumenata ili osetljivih podataka.",
    photoCaption: "Ilustracija savetodavnog razgovora.",
    reassurance3: [
      { title: "Na srpskom jeziku", description: "Postavite pitanja i dobijte objašnjenja na jeziku koji razumete." },
      { title: "Prema vašoj situaciji", description: "Uzimamo u obzir vaše državljanstvo, trenutni status i dogovor s poslodavcem." },
      { title: "Jasni naredni koraci", description: "Razjasnite šta treba da pripremite i kako izgleda postupak za vaš slučaj." },
    ],
    menuPermit: "Radna dozvola i boravak",
    menuWork: "Priprema za rad u Sloveniji",
    menuGuide: "Dokumentacija i postupak",
    menuResources: "Korisne informacije",
    resourcesIntro: "Pogledajte korake za početak, odgovore na česta pitanja i informacije o privatnosti.",
    resourceGuide: "Vodič za rad u Sloveniji",
    resourceFaq: "Česta pitanja",
    resourcePrivacy: "Privatnost",
    resourceFeatured: "Kako početi sa radom u Sloveniji?",
    resourceFeaturedDescription: "Saznajte kako da opišete svoju situaciju, razjasnite mogućnosti i dogovorite potrebnu podršku.",
    footerAbout: "Podrška radnicima za radne dozvole, boravak i pripremu za rad u Sloveniji. Na srpskom, bosanskom i slovenačkom jeziku.",
    footerNavigation: "Korisni linkovi",
    footerMarkets: "Jezici i tržišta",
    footerContact: "Kontakt",
    supportEyebrow: "Podrška za radnike",
    supportTitle: "Pomoć prema vašim potrebama.",
    supportDescription: "Bilo da već imate poslodavca ili tek planirate rad u Sloveniji, prvo razjašnjavamo vaš status i pitanja.",
    supportBullets: [
      "Pregled koraka za radnu dozvolu i boravak",
      "Smernice za pripremu potrebne dokumentacije",
      "Razgovor na srpskom o vašoj situaciji",
    ],
    availabilityTitle: "Kontakt podaci su u pripremi",
  },
  si: {
    eyebrow: "Podpora tujim delavcem v Sloveniji",
    heroWorkCta: "Želim delati v Sloveniji",
    heroPermitCta: "Potrebujem pomoč pri dovoljenju",
    languageHeading: "Podpora v vašem jeziku",
    servicesIntro: "Pomagamo vam razumeti pogoje za delo in prebivanje v Sloveniji ter pripraviti nadaljnje korake glede na vaše okoliščine.",
    processIntro: "Od prvega povpraševanja do dogovora o podpori: pregled vaših potreb, pojasnilo korakov in jasen dogovor pred začetkom storitve.",
    contactIntro: "Na kratko opišite svoje okoliščine brez pošiljanja dokumentov ali občutljivih podatkov.",
    photoCaption: "Ilustracija svetovalnega pogovora.",
    reassurance3: [
      { title: "V vašem jeziku", description: "Vprašanja in pojasnila v slovenščini, bosanščini ali srbščini." },
      { title: "Glede na vaše okoliščine", description: "Upoštevamo vaše državljanstvo, trenutni status in dogovor z delodajalcem." },
      { title: "Jasni naslednji koraki", description: "Razjasnite, kaj morate pripraviti in kako poteka postopek za vaš primer." },
    ],
    menuPermit: "Dovoljenje za delo in prebivanje",
    menuWork: "Priprava na delo v Sloveniji",
    menuGuide: "Dokumentacija in postopek",
    menuResources: "Koristne informacije",
    resourcesIntro: "Oglejte si prve korake, odgovore na pogosta vprašanja in informacije o zasebnosti.",
    resourceGuide: "Vodič za delo v Sloveniji",
    resourceFaq: "Pogosta vprašanja",
    resourcePrivacy: "Zasebnost",
    resourceFeatured: "Kako začeti delati v Sloveniji?",
    resourceFeaturedDescription: "Preverite, kako opisati svoje okoliščine, razjasniti možnosti in se dogovoriti o potrebni podpori.",
    footerAbout: "Podpora delavcem pri dovoljenjih, prebivanju in pripravi na delo v Sloveniji. V slovenščini, bosanščini in srbščini.",
    footerNavigation: "Koristne povezave",
    footerMarkets: "Jeziki in trgi",
    footerContact: "Kontakt",
    supportEyebrow: "Podpora delavcem",
    supportTitle: "Pomoč glede na vaše potrebe.",
    supportDescription: "Ne glede na to, ali delodajalca že imate ali delo v Sloveniji šele načrtujete, najprej razjasnimo vaš status in vprašanja.",
    supportBullets: [
      "Pregled korakov za dovoljenje za delo in prebivanje",
      "Usmeritve za pripravo potrebne dokumentacije",
      "Pogovor o vaših okoliščinah v vašem jeziku",
    ],
    availabilityTitle: "Kontaktni podatki so v pripravi",
  },
};

export const designCopy: Record<MarketKey, DesignCopy> = {
  ba: {
    about: {
      label: "O nama",
      title: "Podrška za rad i boravak.",
      introLead: "Pomažemo radnicima iz Bosne i Hercegovine razumjeti uslove za rad i boravak u Sloveniji.",
      introMuted: "Prolazimo kroz vašu situaciju i objašnjavamo koje korake trebate poduzeti, na bosanskom jeziku.",
    },
    hero: {
      eyebrow: "Za radnike iz Bosne i Hercegovine",
      title: "Rad u Sloveniji.",
      titleAccent: "Uz pravu podršku.",
      description: "Pomažemo vam razumjeti postupak za radnu dozvolu i boravak u Sloveniji.",
      primaryCta: "Zatraži pomoć",
      secondaryCta: "Naše usluge",
      note: "Prvi korak je razgovor. Na vašem jeziku.",
    },
    dualServices: {
      tabs: [
        {
          title: "Rad i boravak",
          description: "Razumijte potrebnu dokumentaciju i postupak za rad i boravak u Sloveniji, prema svojoj situaciji.",
          label: "Saznajte šta vam treba",
        },
        {
          title: "Podrška za radnike",
          description: "Razgovaramo o vašem iskustvu, statusu i pitanjima te objašnjavamo naredne korake za rad u Sloveniji.",
          label: "Postavite pitanje",
        },
      ],
    },
    pathway: {
      label: "Kako početi",
      title: "Kako do pomoći?",
      description: "Pošaljite kratak opis svoje situacije. Zatim razjašnjavamo vaše potrebe i mogući obim podrške.",
      items: [
        { title: "Pošaljite upit", description: "Recite nam odakle dolazite i imate li već poslodavca." },
        { title: "Razgovaramo", description: "Razjašnjavamo vaše mogućnosti za rad i boravak u Sloveniji." },
        { title: "Dogovaramo podršku", description: "Dogovaramo obim podrške i eventualne troškove prije početka usluge." },
      ],
    },
    situation: {
      label: "Vaša situacija",
      title: "Kakva vam pomoć treba?",
      items: [
        { title: "Tek tražim posao.", description: "Želim saznati kako početi raditi u Sloveniji.", cta: "Pitajte za sljedeće korake", value: "work" },
        { title: "Već imam poslodavca.", description: "Imam poslodavca i trebam pomoć oko radne dozvole i boravka.", cta: "Pitajte za dozvolu", value: "permit" },
      ],
    },
    support: {
      label: "Naše usluge",
      title: "Pomoć oko dozvole i dokumentacije.",
      items: [
        { title: "Priprema dokumentacije", description: "Razumijte koje dokumente trebate pripremiti i koja pitanja razjasniti prije pokretanja postupka." },
        { title: "Razumijevanje postupka", description: "Jednostavna objašnjenja o radu i boravku, uz uvažavanje vašeg državljanstva i okolnosti." },
        { title: "Razgovor o vašem slučaju", description: "Već imate poslodavca ili tek istražujete mogućnosti? Počinjemo od onoga što je vama važno." },
      ],
    },
    navigation: {
      services: "Usluge",
      about: "O nama",
      process: "Kako početi",
      faq: "Česta pitanja",
      contact: "Zatraži pomoć",
      servicesTitle: "Podrška za rad u Sloveniji",
      servicesDescription: "Informacije o dozvolama, dokumentaciji i pripremi za rad u Sloveniji.",
    },
    common: {
      slovenia: "Slovenija",
      regionLine: "Bosna i Hercegovina → Slovenija",
      languageNote: "Razgovaramo na bosanskom.",
      visualNote: "Rad i boravak u Sloveniji",
      scroll: "Istražite dalje",
      exampleLabel: "Primjer situacije",
      prepareLabel: "Šta pripremiti",
      documentsLabel: "Dokumentacija",
      checklistLabel: "Pregled koraka",
      progressLabel: "Korak po korak",
      consultation: "Razgovor o vašoj situaciji",
      contactAvailability: "Kontakt podaci su u pripremi.",
      footerWordmark: "DOBAR KORAK",
      openServiceMenu: "Otvori pregled podrške",
      closeServiceMenu: "Zatvori pregled podrške",
    },
    footer: {
      title: "Kako vam možemo pomoći?",
      description: "Opišite svoju situaciju i pripremite upit za razgovor.",
      cta: "Zatraži pomoć",
    },
  },
  rs: {
    about: {
      label: "O nama",
      title: "Podrška za rad i boravak.",
      introLead: "Pomažemo radnicima iz Srbije da razumeju uslove za rad i boravak u Sloveniji.",
      introMuted: "Prolazimo kroz vašu situaciju i objašnjavamo koje korake treba da preduzmete, na srpskom jeziku.",
    },
    hero: {
      eyebrow: "Za radnike iz Srbije",
      title: "Rad u Sloveniji.",
      titleAccent: "Uz pravu podršku.",
      description: "Pomažemo vam da razumete postupak za radnu dozvolu i boravak u Sloveniji.",
      primaryCta: "Zatraži pomoć",
      secondaryCta: "Naše usluge",
      note: "Prvi korak je razgovor. Na vašem jeziku.",
    },
    dualServices: {
      tabs: [
        {
          title: "Rad i boravak",
          description: "Razumite potrebnu dokumentaciju i postupak za rad i boravak u Sloveniji, prema svojoj situaciji.",
          label: "Saznajte šta vam je potrebno",
        },
        {
          title: "Podrška za radnike",
          description: "Razgovaramo o vašem iskustvu, statusu i pitanjima i objašnjavamo naredne korake za rad u Sloveniji.",
          label: "Postavite pitanje",
        },
      ],
    },
    pathway: {
      label: "Kako početi",
      title: "Kako do pomoći?",
      description: "Pošaljite kratak opis svoje situacije. Zatim razjašnjavamo vaše potrebe i mogući obim podrške.",
      items: [
        { title: "Pošaljite upit", description: "Recite nam odakle dolazite i da li već imate poslodavca." },
        { title: "Razgovaramo", description: "Razjašnjavamo vaše mogućnosti za rad i boravak u Sloveniji." },
        { title: "Dogovaramo podršku", description: "Dogovaramo obim podrške i eventualne troškove pre početka usluge." },
      ],
    },
    situation: {
      label: "Vaša situacija",
      title: "Kakva vam je pomoć potrebna?",
      items: [
        { title: "Tek tražim posao.", description: "Želim da saznam kako da počnem da radim u Sloveniji.", cta: "Pitajte za sledeće korake", value: "work" },
        { title: "Već imam poslodavca.", description: "Imam poslodavca i potrebna mi je pomoć oko radne dozvole i boravka.", cta: "Pitajte za dozvolu", value: "permit" },
      ],
    },
    support: {
      label: "Naše usluge",
      title: "Pomoć oko dozvole i dokumentacije.",
      items: [
        { title: "Priprema dokumentacije", description: "Razumite koje dokumente treba da pripremite i koja pitanja da razjasnite pre pokretanja postupka." },
        { title: "Razumevanje postupka", description: "Jednostavna objašnjenja o radu i boravku, uz uvažavanje vašeg državljanstva i okolnosti." },
        { title: "Razgovor o vašem slučaju", description: "Već imate poslodavca ili tek istražujete mogućnosti? Počinjemo od onoga što je vama važno." },
      ],
    },
    navigation: {
      services: "Usluge",
      about: "O nama",
      process: "Kako početi",
      faq: "Česta pitanja",
      contact: "Zatraži pomoć",
      servicesTitle: "Podrška za rad u Sloveniji",
      servicesDescription: "Informacije o dozvolama, dokumentaciji i pripremi za rad u Sloveniji.",
    },
    common: {
      slovenia: "Slovenija",
      regionLine: "Srbija → Slovenija",
      languageNote: "Razgovaramo na srpskom.",
      visualNote: "Rad i boravak u Sloveniji",
      scroll: "Istražite dalje",
      exampleLabel: "Primer situacije",
      prepareLabel: "Šta pripremiti",
      documentsLabel: "Dokumentacija",
      checklistLabel: "Pregled koraka",
      progressLabel: "Korak po korak",
      consultation: "Razgovor o vašoj situaciji",
      contactAvailability: "Kontakt podaci su u pripremi.",
      footerWordmark: "DOBAR KORAK",
      openServiceMenu: "Otvori pregled podrške",
      closeServiceMenu: "Zatvori pregled podrške",
    },
    footer: {
      title: "Kako vam možemo pomoći?",
      description: "Opišite svoju situaciju i pripremite upit za razgovor.",
      cta: "Zatraži pomoć",
    },
  },
  si: {
    about: {
      label: "O nas",
      title: "Podpora pri delu in prebivanju.",
      introLead: "Delavcem iz Bosne in Hercegovine, Srbije in drugih držav pomagamo razumeti pogoje za delo in prebivanje v Sloveniji.",
      introMuted: "Pregledamo vaše okoliščine in pojasnimo, katere korake morate narediti, v jeziku, ki ga razumete.",
    },
    hero: {
      eyebrow: "Podpora tujim delavcem v Sloveniji",
      title: "Delo v Sloveniji.",
      titleAccent: "S pravo podporo.",
      description: "Pomagamo vam razumeti postopek za dovoljenje za delo in prebivanje v Sloveniji.",
      primaryCta: "Zaprosi za pomoč",
      secondaryCta: "Naše storitve",
      note: "Prvi korak je pogovor. V vašem jeziku.",
    },
    dualServices: {
      tabs: [
        {
          title: "Delo in prebivanje",
          description: "Razumite potrebno dokumentacijo in postopek za delo in prebivanje v Sloveniji glede na svoje okoliščine.",
          label: "Spoznajte, kaj potrebujete",
        },
        {
          title: "Podpora delavcem",
          description: "Pogovorimo se o vaših izkušnjah, statusu in vprašanjih ter pojasnimo nadaljnje korake za delo v Sloveniji.",
          label: "Zastavite vprašanje",
        },
      ],
    },
    pathway: {
      label: "Kako začeti",
      title: "Kako do pomoči?",
      description: "Pošljite kratek opis svojih okoliščin. Nato razjasnimo vaše potrebe in možen obseg podpore.",
      items: [
        { title: "Pošljite povpraševanje", description: "Povejte nam, od kod prihajate in ali delodajalca že imate." },
        { title: "Pogovorimo se", description: "Razjasnimo vaše možnosti za delo in prebivanje v Sloveniji." },
        { title: "Dogovorimo podporo", description: "Obseg podpore in morebitne stroške dogovorimo pred začetkom storitve." },
      ],
    },
    situation: {
      label: "Vaše okoliščine",
      title: "Kakšno pomoč potrebujete?",
      items: [
        { title: "Zaposlitev šele iščem.", description: "Želim izvedeti, kako začeti delati v Sloveniji.", cta: "Vprašajte o naslednjih korakih", value: "work" },
        { title: "Delodajalca že imam.", description: "Delodajalca že imam in potrebujem pomoč pri dovoljenju za delo in prebivanje.", cta: "Vprašajte o dovoljenju", value: "permit" },
      ],
    },
    support: {
      label: "Naše storitve",
      title: "Pomoč pri dovoljenju in dokumentaciji.",
      items: [
        { title: "Priprava dokumentacije", description: "Razumite, katere dokumente morate pripraviti in katera vprašanja razjasniti pred začetkom postopka." },
        { title: "Razumevanje postopka", description: "Preprosta pojasnila o delu in prebivanju ob upoštevanju vašega državljanstva in okoliščin." },
        { title: "Pogovor o vašem primeru", description: "Delodajalca že imate ali možnosti šele raziskujete? Začnemo pri tem, kar je pomembno za vas." },
      ],
    },
    navigation: {
      services: "Storitve",
      about: "O nas",
      process: "Kako začeti",
      faq: "Pogosta vprašanja",
      contact: "Zaprosi za pomoč",
      servicesTitle: "Podpora pri delu v Sloveniji",
      servicesDescription: "Informacije o dovoljenjih, dokumentaciji in pripravi na delo v Sloveniji.",
    },
    common: {
      slovenia: "Slovenija",
      regionLine: "Bosna in Hercegovina, Srbija in druge države → Slovenija",
      languageNote: "Pogovor v slovenščini, bosanščini ali srbščini.",
      visualNote: "Delo in prebivanje v Sloveniji",
      scroll: "Raziščite več",
      exampleLabel: "Primer situacije",
      prepareLabel: "Kaj pripraviti",
      documentsLabel: "Dokumentacija",
      checklistLabel: "Pregled korakov",
      progressLabel: "Korak za korakom",
      consultation: "Pogovor o vaših okoliščinah",
      contactAvailability: "Kontaktni podatki so v pripravi.",
      footerWordmark: "DOBAR KORAK",
      openServiceMenu: "Odpri pregled podpore",
      closeServiceMenu: "Zapri pregled podpore",
    },
    footer: {
      title: "Kako vam lahko pomagamo?",
      description: "Opišite svoje okoliščine in pripravite povpraševanje.",
      cta: "Zaprosi za pomoč",
    },
  },
};
