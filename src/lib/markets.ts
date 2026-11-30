export const marketKeys = ["ba", "rs", "si"] as const;

export type MarketKey = (typeof marketKeys)[number];

type Option = { value: string; label: string };

export interface Market {
  key: MarketKey;
  locale: string;
  language: string;
  country: string;
  flag: string;
  brand: string;
  nav: {
    process: string;
    services: string;
    faq: string;
    contact: string;
    language: string;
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
  benefits: {
    eyebrow: string;
    title: string;
    description: string;
    items: { title: string; description: string; icon: "message" | "file" | "compass" }[];
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    items: { title: string; description: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { question: string; answer: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    form: {
      name: string;
      email: string;
      phone: string;
      citizenship: string;
      situation: string;
      message: string;
      consent: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      unavailable: string;
      validation: string;
      placeholders: { name: string; email: string; phone: string; message: string };
      citizenshipOptions: Option[];
      situationOptions: Option[];
    };
  };
  footer: { tagline: string; copyright: string; privacy: string; legal: string };
  legalNote: string;
}

export const markets: Record<MarketKey, Market> = {
  ba: {
    key: "ba",
    locale: "bs-BA",
    language: "Bosanski",
    country: "Bosna i Hercegovina",
    flag: "🇧🇦",
    brand: "Dobar korak",
    nav: {
      process: "Kako do posla",
      services: "Kako pomažemo",
      faq: "Česta pitanja",
      contact: "Zatraži pomoć",
      language: "Odaberi jezik",
    },
    hero: {
      eyebrow: "Iz Bosne i Hercegovine u Sloveniju",
      title: "Vaš novi početak",
      titleAccent: "u Sloveniji.",
      description: "Želite raditi u Sloveniji, ali ne znate odakle krenuti? Tu smo da vam pomognemo razumjeti put do posla, radne dozvole i boravka. Na vašem jeziku, korak po korak.",
      primaryCta: "Želim raditi u Sloveniji",
      secondaryCta: "Pogledaj kako pomažemo",
      note: "Prvi korak je razgovor. Bez slanja dokumenata.",
    },
    benefits: {
      eyebrow: "Podrška za vaš sljedeći korak",
      title: "Manje nepoznanica. Više jasnoće.",
      description: "Svaka situacija je drugačija. Krećemo od vaše priče i pomažemo vam razumjeti šta slijedi.",
      items: [
        {
          title: "Razgovaramo vašim jezikom",
          description: "Postavite pitanja na bosanskom. Objasnit ćemo korake jednostavno i razumljivo.",
          icon: "message",
        },
        {
          title: "Jasniji put do dozvole",
          description: "Pomažemo vam razumjeti potrebnu dokumentaciju i postupak za rad i boravak, prema vašoj situaciji.",
          icon: "file",
        },
        {
          title: "Smjernice za novi početak",
          description: "Bilo da već imate poslodavca ili tek istražujete mogućnosti, zajedno razmatramo naredne korake.",
          icon: "compass",
        },
      ],
    },
    process: {
      eyebrow: "Jedan po jedan korak",
      title: "Od prvog pitanja do jasnog plana.",
      description: "Ne morate imati sve odgovore da biste nam se javili.",
      items: [
        { title: "Recite nam nešto o sebi", description: "Pošaljite kratak upit: odakle dolazite, kakvo iskustvo imate i treba li vam pomoć s poslom ili dozvolom." },
        { title: "Razgovaramo o vašoj situaciji", description: "Prolazimo kroz vaše ciljeve, status i pitanja kako bismo razumjeli koja vam je podrška potrebna." },
        { title: "Dogovaramo naredne korake", description: "Dobijate pregled onoga što slijedi. Obim podrške i eventualne troškove dogovaramo prije početka usluge." },
      ],
    },
    faq: {
      eyebrow: "Dobro je znati",
      title: "Pitanja koja možda već imate.",
      items: [
        { question: "Mogu li vam se javiti ako još nemam posao?", answer: "Da. Napišite nam kakav posao tražite i koje iskustvo imate. Možemo razgovarati o vašim mogućnostima i koracima za početak. Slanje upita ne znači da je posao osiguran." },
        { question: "Već imam poslodavca. Možete li pomoći s dozvolom?", answer: "Javite nam gdje se trenutno nalazite i šta ste već dogovorili s poslodavcem. Na osnovu vaše situacije možemo razmotriti potrebne korake za rad i boravak. Vrsta postupka zavisi od državljanstva i drugih okolnosti." },
        { question: "Koliko traje postupak i koliko košta podrška?", answer: "Trajanje zavisi od vašeg slučaja, dokumentacije i nadležnih organa. Nakon početnog razgovora razjašnjavamo obim moguće podrške i eventualne troškove prije nego što se odlučite za uslugu. Ne obećavamo tačan rok ni odobrenje dozvole." },
        { question: "Trebam li odmah poslati pasoš ili druge dokumente?", answer: "Ne. Za prvi upit dovoljni su kontakt i kratak opis vaše situacije. Nemojte kroz ovaj obrazac slati brojeve dokumenata, zdravstvene podatke ili druge osjetljive informacije." },
      ],
    },
    contact: {
      eyebrow: "Počnimo od vaše priče",
      title: "Spremni za prvi korak?",
      description: "Ostavite kontakt i recite nam kakva vam pomoć treba. Za početak ne trebate slati dokumente.",
      form: {
        name: "Ime i prezime",
        email: "E-mail adresa",
        phone: "Telefon (nije obavezno)",
        citizenship: "Državljanstvo",
        situation: "Kako vam možemo pomoći?",
        message: "Vaša poruka",
        consent: "Saglasan/na sam da se moji podaci koriste za odgovor na ovaj upit. Pročitao/la sam obavijest o privatnosti.",
        submit: "Pripremi upit",
        sending: "Pripremamo vaš upit…",
        success: "Vaš upit je spreman. Odaberite kako ga želite poslati.",
        error: "Provjerite podatke i pokušajte ponovo pripremiti upit.",
        unavailable: "Kontakt podaci su u pripremi. Upit još nije moguće poslati.",
        validation: "Popunite obavezna polja i potvrdite saglasnost za kontakt.",
        placeholders: {
          name: "Vaše ime i prezime",
          email: "ime@primjer.ba",
          phone: "+387 …",
          message: "Npr. živim u Tuzli, radim kao električar i želim saznati kako početi raditi u Sloveniji.",
        },
        citizenshipOptions: [
          { value: "", label: "Odaberite državljanstvo" },
          { value: "BA", label: "Bosna i Hercegovina" },
          { value: "RS", label: "Srbija" },
          { value: "OTHER", label: "Drugo" },
        ],
        situationOptions: [
          { value: "", label: "Odaberite temu" },
          { value: "work", label: "Rad u Sloveniji" },
          { value: "permit", label: "Pomoć s dozvolom" },
          { value: "other", label: "Drugo pitanje" },
        ],
      },
    },
    footer: {
      tagline: "Vaš sljedeći korak. Na vašem jeziku.",
      copyright: "Sva prava zadržana.",
      privacy: "Privatnost",
      legal: "Informacije na stranici služe kao opće smjernice. Za odluke o dozvolama nadležni su odgovarajući organi.",
    },
    legalNote: "Podrška ne predstavlja garanciju zaposlenja, izdavanja dozvole ili određenog roka postupka.",
  },
  rs: {
    key: "rs",
    locale: "sr-RS",
    language: "Srpski",
    country: "Srbija",
    flag: "🇷🇸",
    brand: "Dobar korak",
    nav: {
      process: "Kako do posla",
      services: "Kako pomažemo",
      faq: "Česta pitanja",
      contact: "Zatraži pomoć",
      language: "Izaberi jezik",
    },
    hero: {
      eyebrow: "Iz Srbije u Sloveniju",
      title: "Vaš novi početak",
      titleAccent: "u Sloveniji.",
      description: "Želite da radite u Sloveniji, ali ne znate odakle da krenete? Tu smo da vam pomognemo da razumete put do posla, radne dozvole i boravka. Na vašem jeziku, korak po korak.",
      primaryCta: "Želim da radim u Sloveniji",
      secondaryCta: "Pogledaj kako pomažemo",
      note: "Prvi korak je razgovor. Bez slanja dokumenata.",
    },
    benefits: {
      eyebrow: "Podrška za vaš sledeći korak",
      title: "Manje nepoznanica. Više jasnoće.",
      description: "Svaka situacija je drugačija. Krećemo od vaše priče i pomažemo vam da razumete šta sledi.",
      items: [
        { title: "Razgovaramo vašim jezikom", description: "Postavite pitanja na srpskom. Objasnićemo korake jednostavno i razumljivo.", icon: "message" },
        { title: "Jasniji put do dozvole", description: "Pomažemo vam da razumete potrebnu dokumentaciju i postupak za rad i boravak, prema vašoj situaciji.", icon: "file" },
        { title: "Smernice za novi početak", description: "Bilo da već imate poslodavca ili tek istražujete mogućnosti, zajedno razmatramo naredne korake.", icon: "compass" },
      ],
    },
    process: {
      eyebrow: "Jedan po jedan korak",
      title: "Od prvog pitanja do jasnog plana.",
      description: "Ne morate da imate sve odgovore da biste nam se javili.",
      items: [
        { title: "Recite nam nešto o sebi", description: "Pošaljite kratak upit: odakle dolazite, kakvo iskustvo imate i da li vam je potrebna pomoć s poslom ili dozvolom." },
        { title: "Razgovaramo o vašoj situaciji", description: "Prolazimo kroz vaše ciljeve, status i pitanja kako bismo razumeli koja vam je podrška potrebna." },
        { title: "Dogovaramo naredne korake", description: "Dobijate pregled onoga što sledi. Obim podrške i eventualne troškove dogovaramo pre početka usluge." },
      ],
    },
    faq: {
      eyebrow: "Dobro je znati",
      title: "Pitanja koja možda već imate.",
      items: [
        { question: "Mogu li da vam se javim ako još nemam posao?", answer: "Da. Napišite nam kakav posao tražite i koje iskustvo imate. Možemo da razgovaramo o vašim mogućnostima i koracima za početak. Slanje upita ne znači da je posao obezbeđen." },
        { question: "Već imam poslodavca. Možete li da pomognete s dozvolom?", answer: "Javite nam gde se trenutno nalazite i šta ste već dogovorili s poslodavcem. Na osnovu vaše situacije možemo da razmotrimo potrebne korake za rad i boravak. Vrsta postupka zavisi od državljanstva i drugih okolnosti." },
        { question: "Koliko traje postupak i koliko košta podrška?", answer: "Trajanje zavisi od vašeg slučaja, dokumentacije i nadležnih organa. Nakon početnog razgovora razjašnjavamo obim moguće podrške i eventualne troškove pre nego što se odlučite za uslugu. Ne obećavamo tačan rok ni odobrenje dozvole." },
        { question: "Da li treba odmah da pošaljem pasoš ili druge dokumente?", answer: "Ne. Za prvi upit dovoljni su kontakt i kratak opis vaše situacije. Nemojte kroz ovaj obrazac slati brojeve dokumenata, zdravstvene podatke ili druge osetljive informacije." },
      ],
    },
    contact: {
      eyebrow: "Počnimo od vaše priče",
      title: "Spremni za prvi korak?",
      description: "Ostavite kontakt i recite nam kakva vam je pomoć potrebna. Za početak ne treba da šaljete dokumente.",
      form: {
        name: "Ime i prezime",
        email: "Imejl adresa",
        phone: "Telefon (nije obavezno)",
        citizenship: "Državljanstvo",
        situation: "Kako možemo da vam pomognemo?",
        message: "Vaša poruka",
        consent: "Saglasan/na sam da se moji podaci koriste za odgovor na ovaj upit. Pročitao/la sam obaveštenje o privatnosti.",
        submit: "Pripremi upit",
        sending: "Pripremamo vaš upit…",
        success: "Vaš upit je spreman. Izaberite kako želite da ga pošaljete.",
        error: "Proverite podatke i pokušajte ponovo da pripremite upit.",
        unavailable: "Kontakt podaci su u pripremi. Upit još nije moguće poslati.",
        validation: "Popunite obavezna polja i potvrdite saglasnost za kontakt.",
        placeholders: {
          name: "Vaše ime i prezime",
          email: "ime@primer.rs",
          phone: "+381 …",
          message: "Npr. živim u Nišu, radim kao električar i želim da saznam kako da počnem da radim u Sloveniji.",
        },
        citizenshipOptions: [
          { value: "", label: "Izaberite državljanstvo" },
          { value: "RS", label: "Srbija" },
          { value: "BA", label: "Bosna i Hercegovina" },
          { value: "OTHER", label: "Drugo" },
        ],
        situationOptions: [
          { value: "", label: "Izaberite temu" },
          { value: "work", label: "Rad u Sloveniji" },
          { value: "permit", label: "Pomoć s dozvolom" },
          { value: "other", label: "Drugo pitanje" },
        ],
      },
    },
    footer: {
      tagline: "Vaš sledeći korak. Na vašem jeziku.",
      copyright: "Sva prava zadržana.",
      privacy: "Privatnost",
      legal: "Informacije na stranici služe kao opšte smernice. Za odluke o dozvolama nadležni su odgovarajući organi.",
    },
    legalNote: "Podrška ne predstavlja garanciju zaposlenja, izdavanja dozvole ili određenog roka postupka.",
  },
  si: {
    key: "si",
    locale: "sl-SI",
    language: "Slovenščina",
    country: "Slovenija",
    flag: "🇸🇮",
    brand: "Dobar korak",
    nav: {
      process: "Pot do zaposlitve",
      services: "Kako pomagamo",
      faq: "Pogosta vprašanja",
      contact: "Zaprosi za pomoč",
      language: "Izberi jezik",
    },
    hero: {
      eyebrow: "Podpora pri zaposlitvi in dovoljenjih",
      title: "Vaš nov začetek",
      titleAccent: "v Sloveniji.",
      description: "Želite delati v Sloveniji, pa ne veste, kje začeti? Pomagamo vam razumeti pot do zaposlitve ter dovoljenja za delo in prebivanje. V vašem jeziku, korak za korakom.",
      primaryCta: "Želim delati v Sloveniji",
      secondaryCta: "Poglejte, kako pomagamo",
      note: "Prvi korak je pogovor. Brez pošiljanja dokumentov.",
    },
    benefits: {
      eyebrow: "Podpora pri vašem naslednjem koraku",
      title: "Manj neznank. Več jasnosti.",
      description: "Vsaka situacija je drugačna. Začnemo pri vaši zgodbi in vam pomagamo razumeti naslednje korake.",
      items: [
        { title: "Pogovor v vašem jeziku", description: "Vprašanja nam lahko zastavite v slovenščini, bosanščini ali srbščini. Korake pojasnimo preprosto in razumljivo.", icon: "message" },
        { title: "Jasnejša pot do dovoljenja", description: "Pomagamo vam razumeti potrebno dokumentacijo in postopek za delo in prebivanje glede na vaše okoliščine.", icon: "file" },
        { title: "Usmeritve za nov začetek", description: "Ne glede na to, ali delodajalca že imate ali možnosti šele raziskujete, skupaj pregledamo naslednje korake.", icon: "compass" },
      ],
    },
    process: {
      eyebrow: "Korak za korakom",
      title: "Od prvega vprašanja do jasnega načrta.",
      description: "Za prvi stik ne potrebujete vseh odgovorov.",
      items: [
        { title: "Povejte nam nekaj o sebi", description: "Pošljite kratko povpraševanje: od kod prihajate, kakšne izkušnje imate in ali potrebujete pomoč pri zaposlitvi ali dovoljenju." },
        { title: "Pogovorimo se o vaši situaciji", description: "Pregledamo vaše cilje, trenutni status in vprašanja, da razumemo, kakšno podporo potrebujete." },
        { title: "Dogovorimo se o naslednjih korakih", description: "Prejmete pregled nadaljnjih korakov. Obseg podpore in morebitne stroške dogovorimo pred začetkom storitve." },
      ],
    },
    faq: {
      eyebrow: "Dobro je vedeti",
      title: "Vprašanja, ki jih morda že imate.",
      items: [
        { question: "Se lahko obrnem na vas, če zaposlitve še nimam?", answer: "Da. Napišite nam, kakšno delo iščete in kakšne izkušnje imate. Pogovorimo se lahko o vaših možnostih in prvih korakih. Oddaja povpraševanja ne pomeni zagotovljene zaposlitve." },
        { question: "Delodajalca že imam. Lahko pomagate pri dovoljenju?", answer: "Sporočite nam, kje se trenutno nahajate in kaj ste se že dogovorili z delodajalcem. Glede na vaše okoliščine lahko pregledamo potrebne korake za delo in prebivanje. Vrsta postopka je odvisna od državljanstva in drugih okoliščin." },
        { question: "Kako dolgo traja postopek in koliko stane podpora?", answer: "Trajanje je odvisno od vašega primera, dokumentacije in pristojnih organov. Po uvodnem pogovoru pojasnimo obseg morebitne podpore in stroške, preden se odločite za storitev. Ne zagotavljamo točnega roka ali odobritve dovoljenja." },
        { question: "Moram takoj poslati potni list ali druge dokumente?", answer: "Ne. Za prvo povpraševanje zadostujejo kontaktni podatki in kratek opis vaše situacije. Prek tega obrazca ne pošiljajte številk dokumentov, zdravstvenih podatkov ali drugih občutljivih informacij." },
      ],
    },
    contact: {
      eyebrow: "Začnimo pri vaši zgodbi",
      title: "Pripravljeni na prvi korak?",
      description: "Pustite kontaktne podatke in nam povejte, kakšno pomoč potrebujete. Za začetek ni treba pošiljati dokumentov.",
      form: {
        name: "Ime in priimek",
        email: "E-poštni naslov",
        phone: "Telefon (neobvezno)",
        citizenship: "Državljanstvo",
        situation: "Kako vam lahko pomagamo?",
        message: "Vaše sporočilo",
        consent: "Soglašam z uporabo svojih podatkov za odgovor na to povpraševanje. Prebral/a sem obvestilo o zasebnosti.",
        submit: "Pripravi povpraševanje",
        sending: "Pripravljamo vaše povpraševanje…",
        success: "Vaše povpraševanje je pripravljeno. Izberite, kako ga želite poslati.",
        error: "Preverite podatke in znova pripravite povpraševanje.",
        unavailable: "Kontaktni podatki so v pripravi. Povpraševanja še ni mogoče poslati.",
        validation: "Izpolnite obvezna polja in potrdite soglasje za stik.",
        placeholders: {
          name: "Vaše ime in priimek",
          email: "ime@primer.si",
          phone: "+386 …",
          message: "Npr. prihajam iz Bosne in Hercegovine, po poklicu sem električar in me zanima delo v Sloveniji.",
        },
        citizenshipOptions: [
          { value: "", label: "Izberite državljanstvo" },
          { value: "BA", label: "Bosna in Hercegovina" },
          { value: "RS", label: "Srbija" },
          { value: "OTHER", label: "Drugo" },
        ],
        situationOptions: [
          { value: "", label: "Izberite temo" },
          { value: "work", label: "Delo v Sloveniji" },
          { value: "permit", label: "Pomoč pri dovoljenju" },
          { value: "other", label: "Drugo vprašanje" },
        ],
      },
    },
    footer: {
      tagline: "Vaš naslednji korak. V vašem jeziku.",
      copyright: "Vse pravice pridržane.",
      privacy: "Zasebnost",
      legal: "Informacije na strani so splošne smernice. O dovoljenjih odločajo pristojni organi.",
    },
    legalNote: "Podpora ne zagotavlja zaposlitve, izdaje dovoljenja ali določenega roka postopka.",
  },
};

export function getMarket(key: string): Market | undefined {
  return Object.hasOwn(markets, key) ? markets[key as MarketKey] : undefined;
}
