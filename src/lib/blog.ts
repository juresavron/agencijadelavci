import type { MarketKey } from "./markets";

export const blogPostKeys = ["first-steps", "work-permits", "prepare-enquiry"] as const;
export type BlogPostKey = (typeof blogPostKeys)[number];

const blogImageSizes = {
  "/images/slovenia-bled-hero.webp": { width: 2000, height: 1126 },
  "/images/workshop-support.webp": { width: 1120, height: 1680 },
  "/images/document-support.webp": { width: 1120, height: 1680 },
};

export interface BlogSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  key: BlogPostKey;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  date: string;
  image: keyof typeof blogImageSizes;
  sections: BlogSection[];
  sourceIds: string[];
  related: BlogPostKey[];
}

export interface BlogCopy {
  label: string;
  title: string;
  intro: string;
  readArticle: string;
  allArticles: string;
  backToBlog: string;
  contents: string;
  relatedArticles: string;
  sources: string;
  sourceNote: string;
  dateLabel: string;
  minutesLabel: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaLabel: string;
  homeTitle: string;
  homeIntro: string;
}

export const blogCopy: Record<MarketKey, BlogCopy> = {
  "ba": {
    "label": "Blog",
    "title": "Vodiči za rad u Sloveniji.",
    "intro": "Praktični vodiči o pripremi za rad, dozvolama i boravku u Sloveniji.",
    "readArticle": "Pročitaj članak",
    "allArticles": "Svi članci",
    "backToBlog": "Nazad na blog",
    "contents": "U ovom članku",
    "relatedArticles": "Povezani vodiči",
    "sources": "Službeni izvori",
    "sourceNote": "Opće informacije dopunite aktuelnim uputama službenih izvora za svoj slučaj.",
    "dateLabel": "Objavljeno",
    "minutesLabel": "min čitanja",
    "ctaTitle": "Imate pitanje o svom slučaju?",
    "ctaDescription": "Ukratko opišite situaciju i pripremite upit o radu ili boravku u Sloveniji.",
    "ctaLabel": "Pripremi upit",
    "homeTitle": "Pripremite se za rad u Sloveniji.",
    "homeIntro": "Od prvog razgovora do pripreme za postupak: počnite od pitanja koja su vam važna."
  },
  "rs": {
    "label": "Blog",
    "title": "Vodiči za rad u Sloveniji.",
    "intro": "Praktični vodiči o pripremi za rad, dozvolama i boravku u Sloveniji.",
    "readArticle": "Pročitaj članak",
    "allArticles": "Svi članci",
    "backToBlog": "Nazad na blog",
    "contents": "U ovom članku",
    "relatedArticles": "Povezani vodiči",
    "sources": "Zvanični izvori",
    "sourceNote": "Opšte informacije dopunite aktuelnim uputstvima zvaničnih izvora za svoj slučaj.",
    "dateLabel": "Objavljeno",
    "minutesLabel": "min čitanja",
    "ctaTitle": "Imate pitanje o svom slučaju?",
    "ctaDescription": "Ukratko opišite situaciju i pripremite upit o radu ili boravku u Sloveniji.",
    "ctaLabel": "Pripremi upit",
    "homeTitle": "Pripremite se za rad u Sloveniji.",
    "homeIntro": "Od prvog razgovora do pripreme za postupak: počnite od pitanja koja su vam važna."
  },
  "si": {
    "label": "Blog",
    "title": "Vodiči za delo v Sloveniji.",
    "intro": "Praktični vodiči o pripravi na delo, dovoljenjih in prebivanju v Sloveniji.",
    "readArticle": "Preberi članek",
    "allArticles": "Vsi članki",
    "backToBlog": "Nazaj na blog",
    "contents": "V tem članku",
    "relatedArticles": "Sorodni vodiči",
    "sources": "Uradni viri",
    "sourceNote": "Splošne informacije dopolnite z aktualnimi navodili uradnih virov za svoj primer.",
    "dateLabel": "Objavljeno",
    "minutesLabel": "min branja",
    "ctaTitle": "Imate vprašanje o svojem primeru?",
    "ctaDescription": "Na kratko opišite svoje okoliščine in pripravite povpraševanje o delu ali prebivanju v Sloveniji.",
    "ctaLabel": "Pripravi povpraševanje",
    "homeTitle": "Pripravite se na delo v Sloveniji.",
    "homeIntro": "Od prvega pogovora do priprave na postopek: začnite pri vprašanjih, ki so vam pomembna."
  }
};

export const blogPosts: Record<MarketKey, Record<BlogPostKey, BlogPost>> = {
  "ba": {
    "first-steps": {
      "key": "first-steps",
      "slug": "prvi-koraci-za-rad-u-sloveniji",
      "title": "Prvi koraci za rad u Sloveniji: od plana do jasnih pitanja",
      "excerpt": "Šta razjasniti o poslodavcu, svojoj situaciji i postupku prije nego što počnete pripremati odlazak u Sloveniju.",
      "category": "Početak rada",
      "readMinutes": 3,
      "sections": [
        {
          "id": "plan-i-posao",
          "title": "Počnite od svog plana za rad",
          "paragraphs": [
            "Ako razmišljate o radu u Sloveniji, prvo odvojite dvije teme: kakav posao želite i koji postupak odgovara vašoj situaciji. Dobar opis posla neće sam objasniti uslove za rad i boravak. Jednako tako, opće informacije o dozvolama neće vam reći šta se očekuje na konkretnom radnom mjestu.",
            "Zapišite zanimanje, iskustvo i vrstu posla koji tražite. Ako već razgovarate s poslodavcem, zabilježite naziv firme, mjesto rada i ono što ste za sada dogovorili. Tako možete lakše prepoznati koja pitanja još čekaju odgovor."
          ]
        },
        {
          "id": "vasa-situacija",
          "title": "Objasnite odakle krećete",
          "paragraphs": [
            "Postupak zavisi od državljanstva i trenutnog statusa, a ne samo od zemlje u kojoj ste pronašli oglas. Važno je razjasniti gdje se sada nalazite, imate li već neki osnov boravka i planirate li prvo zaposlenje ili promjenu postojećeg angažmana. Nemojte pretpostaviti da iskustvo prijatelja automatski vrijedi i za vas."
          ],
          "bullets": [
            "Koje državljanstvo imate i u kojoj se zemlji trenutno nalazite?",
            "Imate li poslodavca ili tek istražujete mogućnosti?",
            "Koje pitanje o radu ili boravku prvo želite razjasniti?"
          ]
        },
        {
          "id": "pitanja-poslodavcu",
          "title": "Pripremite pitanja za poslodavca",
          "paragraphs": [
            "Razgovor o poslu vrijedi učiniti što konkretnijim. Tražite jasno objašnjenje radnog mjesta, lokacije i dogovorenih uslova. Ako se spominje smještaj ili prevoz, pitajte kako je to organizovano i koji su troškovi. Sačuvajte pisani pregled dogovora kako kasnije ne biste morali pamtiti različite usmene informacije."
          ],
          "bullets": [
            "Koji posao, radno vrijeme i mjesto rada dogovaramo?",
            "Šta je uključeno u dogovor, a šta trebam organizovati samostalno?",
            "Ko će mi objasniti naredne korake oko dozvole i dokumentacije?"
          ]
        },
        {
          "id": "provjera-informacija",
          "title": "Odvojite dogovor o poslu od uslova za rad",
          "paragraphs": [
            "Ponuda posla sama ne utvrđuje koja prava za rad i boravak imate. Službeni izvori razlikuju postupke prema državljanstvu i statusu. Prije planiranja početka rada provjerite koja se dozvola ili drugi osnov odnosi na vas i koji uslovi za početak rada vrijede u vašem slučaju.",
            "Za polazište koristite službene stranice GOV.SI i Zavoda Republike Slovenije za zapošljavanje navedene ispod članka. Informacije s foruma mogu pomoći da osmislite pitanja, ali za konkretan postupak pratite aktuelne upute nadležnog organa."
          ]
        },
        {
          "id": "sljedeci-korak",
          "title": "Pretvorite plan u prvi upit",
          "paragraphs": [
            "Za koristan prvi razgovor ne morate imati spremnu cijelu dokumentaciju. Dovoljno je da ukratko opišete državljanstvo, gdje ste sada, zanimanje i imate li poslodavca. Dodajte jedno ili dva pitanja koja vas trenutno zaustavljaju.",
            "Pripremite upit na našoj stranici kako biste razjasnili pripremu i postupak za svoju situaciju. Pasoše, identifikacijske brojeve i druge osjetljive podatke ostavite izvan prvog upita."
          ]
        }
      ],
      "date": "2026-11-29",
      "image": "/images/workshop-support.webp",
      "sourceIds": [
        "govEmployment",
        "essSinglePermit",
        "govEntryResidence"
      ],
      "related": [
        "work-permits",
        "prepare-enquiry"
      ]
    },
    "work-permits": {
      "key": "work-permits",
      "slug": "radna-dozvola-i-boravak",
      "title": "Imate poslodavca u Sloveniji: kako razumjeti dozvolu i boravak",
      "excerpt": "Dogovor o poslu je početak. Razjasnite značenje dozvola, uloge u postupku i pitanja koja vrijedi postaviti za svoj slučaj.",
      "category": "Dozvole i boravak",
      "readMinutes": 3,
      "sections": [
        {
          "id": "dogovor-o-poslu",
          "title": "Krenite od onoga što ste dogovorili",
          "paragraphs": [
            "Kada pronađete poslodavca, lako je poželjeti odmah odrediti datum odlaska. Prije toga složite kratak pregled dogovora: koja firma vas planira zaposliti, koji posao ćete raditi i gdje se trenutno nalazite. Provjerite i šta je već pokrenuto, a o čemu ste tek razgovarali.",
            "Ponuda ili razgovor o poslu sami po sebi ne potvrđuju da su ispunjeni uslovi za rad. Za planirani početak provjerite koja prava, odobrenja i drugi uslovi vrijede za vaš status."
          ]
        },
        {
          "id": "znacenje-dozvola",
          "title": "Rad i boravak posmatrajte zajedno",
          "paragraphs": [
            "Službena stranica GOV.SI objašnjava jedinstvenu dozvolu za boravak i rad kao objedinjavanje ta dva područja za državljane trećih zemalja u odgovarajućem postupku. Dozvolu izdaje upravna jedinica, a Zavod za zapošljavanje daje saglasnost u okviru postupka kada je ona potrebna. Upravna jedinica tu saglasnost pribavlja po službenoj dužnosti.",
            "To nije univerzalni opis svake osobe koja dolazi u Sloveniju. Državljanstvo, postojeći boravak i mogući drugi osnovi pristupa tržištu rada mogu uticati na to koji je postupak primjenjiv. Zato prvo provjerite kojoj situaciji pripadate."
          ]
        },
        {
          "id": "bih-srbija",
          "title": "Posebno razjasnite postupak za BiH i Srbiju",
          "paragraphs": [
            "GOV.SI posebno navodi radne dozvole izdane prema sporazumima s Bosnom i Hercegovinom i Srbijom. Takva radna dozvola smatra se saglasnošću Zavoda u postupku izdavanja jedinstvene dozvole. Sama radna dozvola zato se ne treba poistovjećivati s riješenim pitanjem boravka.",
            "Ako čujete da je radna dozvola pokrenuta ili izdana, pitajte na koji se tačno dokument misli i šta još slijedi za vaš slučaj. Provjerite i konkretne uslove početka rada; nemojte ih zaključivati samo iz naziva dokumenta ili tuđeg iskustva."
          ]
        },
        {
          "id": "uloge-i-dokumenti",
          "title": "Dogovorite ko provjerava sljedeći korak",
          "paragraphs": [
            "Zamolite poslodavca za jasan pregled toga šta je dogovoreno i ko je kontakt za pitanja o postupku. Kad dobijete uputu da pripremite dokument, razjasnite kome se dostavlja i na koji se dio postupka odnosi. Tako ćete lakše razlikovati pripremu, podnošenje i odluku nadležnog organa."
          ],
          "bullets": [
            "Koji je postupak predviđen prema mom državljanstvu i statusu?",
            "Šta je već pokrenuto i ko može potvrditi tu informaciju?",
            "Koju dokumentaciju trebam pripremiti i kome se obraćam za upute?"
          ]
        },
        {
          "id": "upit-za-vas-slucaj",
          "title": "Tražite objašnjenje za svoj slučaj",
          "paragraphs": [
            "Za prvi upit navedite državljanstvo, trenutnu zemlju boravka, planirani posao i kratak opis dogovora s poslodavcem. Možete opisati fazu koju ste razumjeli, bez slanja dokumenata ili njihovih brojeva.",
            "Pripremite upit ako želite razjasniti radnu dozvolu, boravak ili pripremu dokumentacije. Tačan obim podrške dogovara se prema vašoj situaciji, a odluke i trajanje postupka zavise od nadležnih organa i okolnosti slučaja."
          ]
        }
      ],
      "date": "2026-11-29",
      "image": "/images/document-support.webp",
      "sourceIds": [
        "govEmployment",
        "essSinglePermit",
        "govEntryResidence"
      ],
      "related": [
        "first-steps",
        "prepare-enquiry"
      ]
    },
    "prepare-enquiry": {
      "key": "prepare-enquiry",
      "slug": "sta-pripremiti-za-prvi-upit",
      "title": "Šta pripremiti za prvi upit o radu u Sloveniji",
      "excerpt": "Kako kratko objasniti svoju situaciju, postaviti korisna pitanja i sačuvati osjetljive podatke za odgovarajući trenutak.",
      "category": "Praktična priprema",
      "readMinutes": 3,
      "sections": [
        {
          "id": "cilj-prvog-upita",
          "title": "Prvi upit služi da razumijemo vašu situaciju",
          "paragraphs": [
            "Ne morate prikupiti sve papire da biste postavili prvo pitanje o radu u Sloveniji. Početni razgovor je korisniji kada se jasno vidi gdje se sada nalazite, šta želite raditi i koji dio postupka vam nije jasan. Duga poruka s mnogo priloga to ne čini nužno jednostavnijim.",
            "Najprije zapišite nekoliko osnovnih činjenica. Razdvojite ono što je već dogovoreno od onoga što tek želite saznati. Ako neki podatak još ne znate, slobodno to napišite umjesto da nagađate."
          ]
        },
        {
          "id": "osnovne-informacije",
          "title": "Pripremite kratak pregled, bez brojeva dokumenata",
          "paragraphs": [
            "Za prvi kontakt dovoljan je pregled koji omogućava razgovor o narednim koracima. U njemu ne trebaju biti fotografija pasoša, lični identifikacijski broj ili podaci drugih osoba. Naša preporuka za početni upit odnosi se na način komunikacije; ona nije službena lista dokumenata za izdavanje dozvole."
          ],
          "bullets": [
            "Ime, državljanstvo i zemlja u kojoj se trenutno nalazite.",
            "Zanimanje ili relevantno iskustvo i posao koji razmatrate.",
            "Informacija imate li poslodavca i šta ste okvirno dogovorili.",
            "Jedno do tri konkretna pitanja o radu, boravku ili pripremi."
          ]
        },
        {
          "id": "postavite-pitanje",
          "title": "Napišite pitanje na koje se može odgovoriti",
          "paragraphs": [
            "Umjesto samo „Trebam papire“, objasnite šta vam trenutno nedostaje. Na primjer: imate razgovor s poslodavcem, ali ne razumijete koji postupak slijedi za vaše državljanstvo. Ili tek istražujete rad u Sloveniji pa želite saznati koja pitanja prvo postaviti.",
            "Nemojte prepisivati brojeve predmeta ili tuđe lične podatke da biste opisali situaciju. Dovoljno je običnim riječima objasniti šta ste do sada uradili i koji odgovor tražite. Ako postoje različite informacije, napišite šta vas u njima zbunjuje."
          ]
        },
        {
          "id": "kasnija-dokumentacija",
          "title": "Tražite listu dokumentacije za svoj slučaj",
          "paragraphs": [
            "Dokumentacija za službeni postupak zavisi od konkretne situacije i aktuelnih uputa. Zato je korisno prvo razjasniti koji se postupak odnosi na vas. Tek zatim pitajte šta se priprema, u kojem obliku, kome se dostavlja i postoje li posebni zahtjevi za određeni dokument.",
            "Ako već imate dokumente, za početak možete navesti njihov opći naziv bez prilaganja kopija. Nemojte unaprijed naručivati dodatne usluge samo zato što ih je neko drugi koristio; prvo provjerite šta je potrebno za vaš postupak."
          ]
        },
        {
          "id": "pregled-poruke",
          "title": "Pregledajte poruku prije slanja",
          "paragraphs": [
            "Obrazac na našoj stranici priprema pregled poruke u vašem pregledniku. Prije slanja možete pročitati sadržaj, ispraviti podatke i provjeriti jeste li izostavili osjetljive informacije. Poruku šaljete sami odabranim kontakt kanalom kada je dostupan.",
            "Pripremite prvi upit s kratkim opisom i najvažnijim pitanjem. Cilj je započeti jasan razgovor o vašim narednim koracima, uz samo onoliko podataka koliko je za taj razgovor potrebno."
          ]
        }
      ],
      "date": "2026-11-29",
      "image": "/images/slovenia-bled-hero.webp",
      "sourceIds": [
        "govEmployment",
        "govEntryResidence"
      ],
      "related": [
        "first-steps",
        "work-permits"
      ]
    }
  },
  "rs": {
    "first-steps": {
      "key": "first-steps",
      "slug": "prvi-koraci-za-rad-u-sloveniji",
      "title": "Prvi koraci za rad u Sloveniji: od plana do jasnih pitanja",
      "excerpt": "Šta razjasniti o poslodavcu, svojoj situaciji i postupku pre nego što počnete pripremati odlazak u Sloveniju.",
      "category": "Početak rada",
      "readMinutes": 3,
      "sections": [
        {
          "id": "plan-i-posao",
          "title": "Počnite od svog plana za rad",
          "paragraphs": [
            "Ako razmišljate o radu u Sloveniji, prvo odvojite dve teme: kakav posao želite i koji postupak odgovara vašoj situaciji. Dobar opis posla neće sam objasniti uslove za rad i boravak. Jednako tako, opšte informacije o dozvolama neće vam reći šta se očekuje na konkretnom radnom mestu.",
            "Zapišite zanimanje, iskustvo i vrstu posla koji tražite. Ako već razgovarate s poslodavcem, zabeležite naziv firme, mesto rada i ono što ste za sada dogovorili. Tako možete lakše prepoznati koja pitanja još čekaju odgovor."
          ]
        },
        {
          "id": "vasa-situacija",
          "title": "Objasnite odakle krećete",
          "paragraphs": [
            "Postupak zavisi od državljanstva i trenutnog statusa, a ne samo od zemlje u kojoj ste pronašli oglas. Važno je razjasniti gde se sada nalazite, da li imate već neki osnov boravka i da li planirate prvo zaposlenje ili promenu postojećeg angažmana. Nemojte pretpostaviti da iskustvo prijatelja automatski vredi i za vas."
          ],
          "bullets": [
            "Koje državljanstvo imate i u kojoj se zemlji trenutno nalazite?",
            "Imate li poslodavca ili tek istražujete mogućnosti?",
            "Koje pitanje o radu ili boravku prvo želite da razjasnite?"
          ]
        },
        {
          "id": "pitanja-poslodavcu",
          "title": "Pripremite pitanja za poslodavca",
          "paragraphs": [
            "Razgovor o poslu vredi učiniti što konkretnijim. Tražite jasno objašnjenje radnog mesta, lokacije i dogovorenih uslova. Ako se spominje smeštaj ili prevoz, pitajte kako je to organizovano i koji su troškovi. Sačuvajte pisani pregled dogovora kako kasnije ne biste morali pamtiti različite usmene informacije."
          ],
          "bullets": [
            "Koji posao, radno vreme i mesto rada dogovaramo?",
            "Šta je uključeno u dogovor, a šta treba da organizujem samostalno?",
            "Ko će mi objasniti naredne korake oko dozvole i dokumentacije?"
          ]
        },
        {
          "id": "provera-informacija",
          "title": "Odvojite dogovor o poslu od uslova za rad",
          "paragraphs": [
            "Ponuda posla sama ne utvrđuje koja prava za rad i boravak imate. Zvanični izvori razlikuju postupke prema državljanstvu i statusu. Pre planiranja početka rada proverite koja se dozvola ili drugi osnov odnosi na vas i koji uslovi za početak rada važe u vašem slučaju.",
            "Za početak koristite zvanične stranice GOV.SI i Zavoda Republike Slovenije za zapošljavanje navedene ispod članka. Informacije s foruma mogu pomoći da osmislite pitanja, ali za konkretan postupak pratite aktuelna uputstva nadležnog organa."
          ]
        },
        {
          "id": "sljedeci-korak",
          "title": "Pretvorite plan u prvi upit",
          "paragraphs": [
            "Za koristan prvi razgovor ne morate da imate spremnu celu dokumentaciju. Dovoljno je da ukratko opišete državljanstvo, gde ste sada, zanimanje i da li imate poslodavca. Dodajte jedno ili dva pitanja koja vas trenutno zaustavljaju.",
            "Pripremite upit na našoj stranici kako biste razjasnili pripremu i postupak za svoju situaciju. Pasoše, identifikacione brojeve i druge osetljive podatke ostavite izvan prvog upita."
          ]
        }
      ],
      "date": "2026-11-29",
      "image": "/images/workshop-support.webp",
      "sourceIds": [
        "govEmployment",
        "essSinglePermit",
        "govEntryResidence"
      ],
      "related": [
        "work-permits",
        "prepare-enquiry"
      ]
    },
    "work-permits": {
      "key": "work-permits",
      "slug": "radna-dozvola-i-boravak",
      "title": "Imate poslodavca u Sloveniji: kako razumeti dozvolu i boravak",
      "excerpt": "Dogovor o poslu je početak. Razjasnite značenje dozvola, uloge u postupku i pitanja koja vredi postaviti za svoj slučaj.",
      "category": "Dozvole i boravak",
      "readMinutes": 3,
      "sections": [
        {
          "id": "dogovor-o-poslu",
          "title": "Krenite od onoga što ste dogovorili",
          "paragraphs": [
            "Kada pronađete poslodavca, lako je poželeti da odmah odredite datum odlaska. Pre toga sastavite kratak pregled dogovora: koja firma vas planira da zaposli, koji posao ćete raditi i gde se trenutno nalazite. Proverite i šta je već pokrenuto, a o čemu ste tek razgovarali.",
            "Ponuda ili razgovor o poslu sami po sebi ne potvrđuju da su ispunjeni uslovi za rad. Za planirani početak proverite koja prava, odobrenja i drugi uslovi važe za vaš status."
          ]
        },
        {
          "id": "znacenje-dozvola",
          "title": "Rad i boravak posmatrajte zajedno",
          "paragraphs": [
            "Zvanična stranica GOV.SI objašnjava jedinstvenu dozvolu za boravak i rad kao objedinjavanje te dve oblasti za državljane trećih zemalja u odgovarajućem postupku. Dozvolu izdaje upravna jedinica, a Zavod za zapošljavanje daje saglasnost u okviru postupka kada je ona potrebna. Upravna jedinica tu saglasnost pribavlja po službenoj dužnosti.",
            "To nije univerzalni opis svake osobe koja dolazi u Sloveniju. Državljanstvo, postojeći boravak i mogući drugi osnovi pristupa tržištu rada mogu uticati na to koji je postupak primenjiv. Zato prvo proverite kojoj situaciji pripadate."
          ]
        },
        {
          "id": "bih-srbija",
          "title": "Posebno razjasnite postupak za BiH i Srbiju",
          "paragraphs": [
            "GOV.SI posebno navodi radne dozvole izdate prema sporazumima s Bosnom i Hercegovinom i Srbijom. Takva radna dozvola smatra se saglasnošću Zavoda u postupku izdavanja jedinstvene dozvole. Sama radna dozvola zato ne treba da se poistovećuje s rešenim pitanjem boravka.",
            "Ako čujete da je radna dozvola pokrenuta ili izdata, pitajte na koji se tačno dokument misli i šta još sledi za vaš slučaj. Proverite i konkretne uslove početka rada; nemojte ih zaključivati samo iz naziva dokumenta ili tuđeg iskustva."
          ]
        },
        {
          "id": "uloge-i-dokumenti",
          "title": "Dogovorite ko proverava sledeći korak",
          "paragraphs": [
            "Zamolite poslodavca za jasan pregled toga šta je dogovoreno i ko je kontakt za pitanja o postupku. Kad dobijete uputstvo da pripremite dokument, razjasnite kome se dostavlja i na koji se deo postupka odnosi. Tako ćete lakše razlikovati pripremu, podnošenje i odluku nadležnog organa."
          ],
          "bullets": [
            "Koji je postupak predviđen prema mom državljanstvu i statusu?",
            "Šta je već pokrenuto i ko može potvrditi tu informaciju?",
            "Koju dokumentaciju treba da pripremim i kome se obraćam za uputstva?"
          ]
        },
        {
          "id": "upit-za-vas-slucaj",
          "title": "Tražite objašnjenje za svoj slučaj",
          "paragraphs": [
            "Za prvi upit navedite državljanstvo, trenutnu zemlju boravka, planirani posao i kratak opis dogovora s poslodavcem. Možete opisati fazu koju ste razumeli, bez slanja dokumenata ili njihovih brojeva.",
            "Pripremite upit ako želite da razjasnite radnu dozvolu, boravak ili pripremu dokumentacije. Tačan obim podrške dogovara se prema vašoj situaciji, a odluke i trajanje postupka zavise od nadležnih organa i okolnosti slučaja."
          ]
        }
      ],
      "date": "2026-11-29",
      "image": "/images/document-support.webp",
      "sourceIds": [
        "govEmployment",
        "essSinglePermit",
        "govEntryResidence"
      ],
      "related": [
        "first-steps",
        "prepare-enquiry"
      ]
    },
    "prepare-enquiry": {
      "key": "prepare-enquiry",
      "slug": "sta-pripremiti-za-prvi-upit",
      "title": "Šta pripremiti za prvi upit o radu u Sloveniji",
      "excerpt": "Kako kratko objasniti svoju situaciju, postaviti korisna pitanja i sačuvati osetljive podatke za odgovarajući trenutak.",
      "category": "Praktična priprema",
      "readMinutes": 3,
      "sections": [
        {
          "id": "cilj-prvog-upita",
          "title": "Prvi upit služi da razumemo vašu situaciju",
          "paragraphs": [
            "Ne morate da prikupite sve papire da biste postavili prvo pitanje o radu u Sloveniji. Početni razgovor je korisniji kada se jasno vidi gde se sada nalazite, šta želite da radite i koji deo postupka vam nije jasan. Duga poruka s mnogo priloga to ne čini nužno jednostavnijim.",
            "Najpre zapišite nekoliko osnovnih činjenica. Razdvojite ono što je već dogovoreno od onoga što tek želite da saznate. Ako neki podatak još ne znate, slobodno to napišite umesto da nagađate."
          ]
        },
        {
          "id": "osnovne-informacije",
          "title": "Pripremite kratak pregled, bez brojeva dokumenata",
          "paragraphs": [
            "Za prvi kontakt dovoljan je pregled koji omogućava razgovor o narednim koracima. U njemu ne treba da budu fotografija pasoša, lični identifikacioni broj ili podaci drugih osoba. Naša preporuka za početni upit odnosi se na način komunikacije; ona nije službena lista dokumenata za izdavanje dozvole."
          ],
          "bullets": [
            "Ime, državljanstvo i zemlja u kojoj se trenutno nalazite.",
            "Zanimanje ili relevantno iskustvo i posao koji razmatrate.",
            "Informacija da li imate poslodavca i šta ste okvirno dogovorili.",
            "Jedno do tri konkretna pitanja o radu, boravku ili pripremi."
          ]
        },
        {
          "id": "postavite-pitanje",
          "title": "Napišite pitanje na koje se može odgovoriti",
          "paragraphs": [
            "Umesto samo „Trebaju mi papiri“, objasnite šta vam trenutno nedostaje. Na primer: imate razgovor s poslodavcem, ali ne razumete koji postupak sledi za vaše državljanstvo. Ili tek istražujete rad u Sloveniji pa želite da saznate koja pitanja prvo da postavite.",
            "Nemojte prepisivati brojeve predmeta ili tuđe lične podatke da biste opisali situaciju. Dovoljno je da običnim rečima objasnite šta ste do sada uradili i koji odgovor tražite. Ako postoje različite informacije, napišite šta vas u njima zbunjuje."
          ]
        },
        {
          "id": "kasnija-dokumentacija",
          "title": "Tražite listu dokumentacije za svoj slučaj",
          "paragraphs": [
            "Dokumentacija za službeni postupak zavisi od konkretne situacije i aktuelnih uputstava. Zato je korisno prvo razjasniti koji se postupak odnosi na vas. Tek zatim pitajte šta se priprema, u kom obliku, kome se dostavlja i da li postoje posebni zahtevi za određeni dokument.",
            "Ako već imate dokumente, za početak možete navesti njihov opšti naziv bez prilaganja kopija. Nemojte unapred naručivati dodatne usluge samo zato što ih je neko drugi koristio; prvo proverite šta je potrebno za vaš postupak."
          ]
        },
        {
          "id": "pregled-poruke",
          "title": "Pregledajte poruku pre slanja",
          "paragraphs": [
            "Obrazac na našoj stranici priprema pregled poruke u vašem pregledaču. Pre slanja možete pročitati sadržaj, ispraviti podatke i proveriti da li ste izostavili osetljive informacije. Poruku šaljete sami odabranim kontakt kanalom kada je dostupan.",
            "Pripremite prvi upit s kratkim opisom i najvažnijim pitanjem. Cilj je započeti jasan razgovor o vašim narednim koracima, uz samo onoliko podataka koliko je za taj razgovor potrebno."
          ]
        }
      ],
      "date": "2026-11-29",
      "image": "/images/slovenia-bled-hero.webp",
      "sourceIds": [
        "govEmployment",
        "govEntryResidence"
      ],
      "related": [
        "first-steps",
        "work-permits"
      ]
    }
  },
  "si": {
    "first-steps": {
      "key": "first-steps",
      "slug": "prva-zaposlitev-v-sloveniji",
      "title": "Prva zaposlitev v Sloveniji: pripravite svoj načrt",
      "excerpt": "Pred odhodom razjasnite svoj položaj, pogoje dela in bivanja ter vprašanja, na katera potrebujete odgovor za naslednji korak.",
      "category": "Prvi koraki",
      "readMinutes": 3,
      "sections": [
        {
          "id": "vas-polozaj",
          "title": "Najprej opišite svoj položaj",
          "paragraphs": [
            "Začetek dela v drugi državi je lažji, če najprej zberete osnovne informacije o sebi. Pot do zaposlitve je lahko odvisna od državljanstva, kraja, kjer trenutno živite, in morebitnega že urejenega statusa v Sloveniji. Izkušnja prijatelja je lahko koristna, vendar vaš primer morda zahteva drugačne korake.",
            "Zapišite državljanstvo, trenutno državo bivanja, poklic in dosedanje delovne izkušnje. Če že imate urejeno prebivanje ali delo v Sloveniji, to opišite z besedami; za prvo vprašanje ne pošiljajte osebnih dokumentov."
          ]
        },
        {
          "id": "delodajalec",
          "title": "Ločite iskanje dela od ponudbe",
          "paragraphs": [
            "Pomembno je vedeti, ali delodajalca šele iščete ali ste že prejeli konkretno ponudbo. Če ga še nimate, pripravite kratek pregled znanj, izkušenj in vrste dela, ki vas zanima. Tako boste lažje pojasnili svoj cilj.",
            "Če ponudbo že imate, preverite ime podjetja, kraj dela in osebo, s katero se dogovarjate. Prosite za jasen opis naslednjih korakov. Dobar korak ponuja praktične usmeritve; poizvedba ne pomeni zagotovljene zaposlitve."
          ]
        },
        {
          "id": "pogoji-dela",
          "title": "Razjasnite pogoje, preden načrtujete odhod",
          "paragraphs": [
            "Ustni pogovor dopolnite z jasnimi pisnimi informacijami. Če česa ne razumete, prosite za pojasnilo pred podpisom pogodbe. Vprašanja niso ovira za sodelovanje, ampak način, da obe strani razumeta dogovor."
          ],
          "bullets": [
            "Kakšne bodo vaše naloge, kraj dela, urnik in predvideni začetek?",
            "Kako so opisani plačilo, morebitni dodatki in stroški, ki jih krijete sami?",
            "Kdaj boste prejeli pogodbo in komu lahko zastavite vprašanja o njeni vsebini?",
            "Kdo bo z vami usklajeval postopke, povezane z delom in prebivanjem?"
          ]
        },
        {
          "id": "bivanje",
          "title": "Bivanje vključite v svoj načrt",
          "paragraphs": [
            "Če nastanitev omenja delodajalec, preverite, kaj ta ponudba dejansko vključuje. Vprašajte po naslovu oziroma lokaciji, številu oseb v prostoru, stroških in pogojih uporabe. Razjasnite tudi prevoz na delo ter kaj se z nastanitvijo zgodi ob spremembi zaposlitve.",
            "Naredite okviren osebni proračun za pot, bivanje, prehrano in začetno obdobje. Datuma selitve ne opirajte samo na obljubljeni datum začetka dela; najprej preverite, kateri postopki morajo biti urejeni za vaš primer.",
            "Če dogovor vključuje stroške, prosite za njihov pregled vnaprej. Shranite pisna pojasnila, da jih lahko pozneje primerjate s pogodbo in dejanskimi pogoji."
          ]
        },
        {
          "id": "prvo-povprasevanje",
          "title": "Naslednji korak naj bo konkreten",
          "paragraphs": [
            "Izberite dve ali tri stvari, ki jih morate najprej razjasniti. Na primer: delodajalca še nimam, ne razumem predlagane nastanitve ali želim preveriti vrstni red postopkov. Tak opis je uporabnejši kot splošno vprašanje, kako priti v Slovenijo.",
            "Pripravite spletno povpraševanje z osnovnimi podatki o svojem položaju in kratkimi vprašanji. Tako boste lažje ugotovili, katere informacije še manjkajo in kaj lahko preverite v naslednjem koraku."
          ]
        }
      ],
      "date": "2026-11-29",
      "image": "/images/workshop-support.webp",
      "sourceIds": [
        "govEmployment",
        "govEntryResidence"
      ],
      "related": [
        "work-permits",
        "prepare-enquiry"
      ]
    },
    "work-permits": {
      "key": "work-permits",
      "slug": "delodajalec-in-urejanje-dovoljenj",
      "title": "Imate delodajalca? Razjasnite postopke za delo in prebivanje",
      "excerpt": "S konkretnimi vprašanji preverite, kdo pripravlja posamezne korake, katere uradne informacije veljajo za vas in kaj še potrebuje pojasnilo.",
      "category": "Delo in prebivanje",
      "readMinutes": 3,
      "sections": [
        {
          "id": "izhodisce",
          "title": "Ponudba je začetek usklajevanja",
          "paragraphs": [
            "Ko najdete delodajalca, se pogovor pogosto premakne k datumu začetka. Preden ga dokončno načrtujete, razjasnite tudi pogoje za delo in prebivanje. Ponudba za zaposlitev sama po sebi še ne potrjuje, da so za vaš položaj urejeni vsi potrebni postopki.",
            "Pomembni so vaše državljanstvo, trenutna lokacija, morebitni obstoječi status in predvidena zaposlitev. Zato splošna razlaga ali izkušnja sodelavca še ni odgovor za vaš primer. Najprej zberite dejstva, nato preverite ustrezna navodila."
          ]
        },
        {
          "id": "odgovornosti",
          "title": "Dogovorite se, kdo naredi kaj",
          "paragraphs": [
            "Delodajalca prosite za jasen pregled sodelovanja pri postopku. Nekatere informacije boste morali zagotoviti sami, druge so povezane s podjetjem in ponujenim delom. Konkretne obveznosti preverite glede na postopek, ki velja za vas."
          ],
          "bullets": [
            "Kateri postopek podjetje predvideva za moj položaj in na katerih uradnih navodilih temelji?",
            "Kdo pripravi in odda posamezne vloge ter kdo spremlja odgovore?",
            "Katere podatke potrebujete od mene in do kdaj?",
            "Komu sporočim spremembo naslova, predvidenega prihoda ali drugih pomembnih okoliščin?"
          ]
        },
        {
          "id": "uradne-informacije",
          "title": "Preverite navodila za svoj primer",
          "paragraphs": [
            "Izhajajte iz aktualnih informacij pristojnih slovenskih organov. Preverite, komu so navodila namenjena in ali ustrezajo vašemu položaju. Nejasnosti oblikujte v konkretno vprašanje za pristojni organ.",
            "Ne sklepajte, da en dokument samodejno uredi vse, kar potrebujete za prihod, prebivanje in delo. Prav tako ne predpostavljajte, da lahko med čakanjem že začnete delati. To preverite posebej glede na svoje okoliščine in ustrezna uradna navodila.",
            "Za nekatere državljane tretjih držav enotno dovoljenje združuje dovoljenje za delo in prebivanje. Za državljane Bosne in Hercegovine ter Srbije lahko veljajo dvostranski sporazumi: delovno dovoljenje takrat šteje kot soglasje Zavoda RS za zaposlovanje v postopku enotnega dovoljenja, samo pa ne nadomesti dovoljenja za prebivanje."
          ]
        },
        {
          "id": "dokumenti-in-cas",
          "title": "Dokumente in čas načrtujte sproti",
          "paragraphs": [
            "Seznam potrebnih dokumentov naj izhaja iz konkretnega postopka. Pred naročanjem prevodov ali pridobivanjem potrdil preverite, kaj se zahteva, v kakšni obliki in za kateri namen. Splošen spletni seznam lahko vsebuje dokumente, ki za vas niso ustrezni, ali izpusti pomembno podrobnost.",
            "Čas priprave, obravnave in morebitnih dopolnitev se lahko razlikuje. Z delodajalcem se dogovorite, kako boste usklajevali predvideni začetek dela, če se postopek podaljša. Shranjujte prejeta navodila in pregled pomembnih datumov."
          ]
        },
        {
          "id": "naslednji-korak",
          "title": "Pripravite vprašanje z jasnim izhodiščem",
          "paragraphs": [
            "Za uporaben prvi pogovor povejte, da delodajalca že imate, katero delo je ponujeno in kje trenutno živite. Dodajte, kaj vam je podjetje doslej pojasnilo ter pri katerem koraku potrebujete usmeritev.",
            "Dobar korak lahko pomaga pri razumevanju informacij in pripravi vprašanj; izid postopka ni zagotovljen. Pripravite spletno povpraševanje z osnovnim opisom položaja. Osebnih dokumentov ob prvem stiku ne prilagajte; morebitni seznam za nadaljnje korake mora biti prilagojen vašemu primeru."
          ]
        }
      ],
      "date": "2026-11-29",
      "image": "/images/document-support.webp",
      "sourceIds": [
        "govEmployment",
        "essSinglePermit",
        "govEntryResidence"
      ],
      "related": [
        "first-steps",
        "prepare-enquiry"
      ]
    },
    "prepare-enquiry": {
      "key": "prepare-enquiry",
      "slug": "kako-pripraviti-prvo-povprasevanje",
      "title": "Kako pripraviti prvo povpraševanje za Dobar korak",
      "excerpt": "Kratek opis položaja in nekaj jasnih vprašanj sta dobra osnova za prvi stik. Osebnih dokumentov v prvem obrazcu ne potrebujete.",
      "category": "Priprava povpraševanja",
      "readMinutes": 3,
      "sections": [
        {
          "id": "namen",
          "title": "Najprej povejte, kaj želite razjasniti",
          "paragraphs": [
            "Za prvo povpraševanje ne potrebujete dolge življenjske zgodbe ali pripravljene mape dokazil. Namen prvega stika je razumeti vaš trenutni položaj in vprašanje, pri katerem potrebujete praktično usmeritev. Kratek, urejen opis pomaga prepoznati, katere informacije še manjkajo.",
            "Začnite z enim stavkom o svojem cilju. Na primer: iščem informacije o prvi zaposlitvi v Sloveniji, imam ponudbo delodajalca ali želim razumeti naslednji korak pri urejanju svojega položaja. Nato dodajte osnovna dejstva, ki pojasnijo vaše izhodišče."
          ]
        },
        {
          "id": "osnovni-podatki",
          "title": "Pripravite šest osnovnih podatkov",
          "paragraphs": [
            "Pred izpolnjevanjem obrazca si lahko naredite kratek osnutek. Zapišite podatke, ki jih poznate; če pri čem niste prepričani, to povejte z običajnimi besedami. Ni treba ugibati uradnega imena postopka."
          ],
          "bullets": [
            "Ime, s katerim se želite predstaviti.",
            "Državljanstvo, ker je pomembno za razumevanje vašega položaja.",
            "Državo oziroma kraj, kjer se trenutno nahajate.",
            "Poklic, vrsto dela in kratek opis pomembnih izkušenj.",
            "Podatek, ali delodajalca že imate ali ga šele iščete.",
            "Dve ali tri kratka vprašanja, na katera želite odgovor."
          ]
        },
        {
          "id": "jasna-vprasanja",
          "title": "Splošno skrb spremenite v vprašanje",
          "paragraphs": [
            "Vprašanje »Kako uredim vse?« težko pokaže, kje potrebujete pomoč. Bolj uporabno je zapisati, kaj že veste in kaj ostaja odprto. Če imate delodajalca, navedite, ali ste se že pogovarjali o pogodbi, nastanitvi in postopkih.",
            "Primer kratkega opisa: »Trenutno živim zunaj Slovenije in delam kot kuhar. Delodajalca že imam. Predlagal je začetek dela, vendar še ne razumem, kdo pripravi posamezne korake. Kaj naj ga najprej vprašam?« Dodajte svoje državljanstvo in opis prilagodite dejanskemu položaju."
          ]
        },
        {
          "id": "brez-dokumentov",
          "title": "Prvega obrazca ne polnite z dokazili",
          "paragraphs": [
            "V prvo povpraševanje ne vključujte fotografij ali kopij potnega lista, osebne izkaznice oziroma drugih osebnih dokumentov. Prav tako za začetni opis ne potrebujete številk dokumentov ali podrobnih zdravstvenih in finančnih podatkov. Bistveno lahko pojasnite z nekaj stavki.",
            "Če bo za nadaljnje razumevanje primera potrebna dodatna dokumentacija, mora biti najprej jasno, kaj je potrebno in zakaj. Seznam je odvisen od vaših okoliščin in konkretnega postopka. Univerzalna mapa obveznih prilog za prvo povpraševanje zato ni ustrezno izhodišče."
          ]
        },
        {
          "id": "pregled-in-oddaja",
          "title": "Preberite osnutek in naredite naslednji korak",
          "paragraphs": [
            "Pred oddajo preverite, ali je iz opisa razvidno, kje ste zdaj, ali imate delodajalca in kaj želite izvedeti. Odstranite nepotrebne osebne podrobnosti ter vprašanja razvrstite po pomembnosti. Če vam delodajalec že daje navodila, na kratko povzemite, kateri del vam ni jasen.",
            "Povpraševanje je začetek pogovora in praktičnega usmerjanja; ne zagotavlja zaposlitve ali odobritve postopka. Pripravite svoje osnovne podatke, izberite najpomembnejša vprašanja in jih vnesite v spletni obrazec Dobar korak."
          ]
        }
      ],
      "date": "2026-11-29",
      "image": "/images/slovenia-bled-hero.webp",
      "sourceIds": [
        "govEmployment",
        "govEntryResidence"
      ],
      "related": [
        "first-steps",
        "work-permits"
      ]
    }
  }
};

export function getBlogPosts(market: MarketKey): BlogPost[] {
  return blogPostKeys.map((key) => blogPosts[market][key]);
}

export function getBlogPost(market: MarketKey, slug: string): BlogPost | undefined {
  return getBlogPosts(market).find((post) => post.slug === slug);
}

export function blogPostPath(market: MarketKey, key: BlogPostKey): string {
  return `/${market}/blog/${blogPosts[market][key].slug}`;
}

export function getBlogImageSize(image: BlogPost["image"]) {
  return blogImageSizes[image];
}
