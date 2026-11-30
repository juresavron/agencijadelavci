import type { MarketKey } from "./markets";

export const ui = {
  ba: {
    menu: "Otvori meni", close: "Zatvori meni", destination: "Slovenija", origin: "Bosna i Hercegovina",
    journey: "Vaš novi početak", journeyNote: "Od prvog pitanja do sljedećeg koraka.", support: "Podrška na vašem jeziku",
    explore: "Odaberite svoje tržište", optional: "neobavezno", ready: "Vaš upit je spreman", edit: "Uredi upit",
    prepareNote: "Upit prvo pregledate. Ništa se ne šalje automatski.",
    review: "Provjerite poruku, a zatim odaberite kanal. Poruku šaljete sami u aplikaciji koja se otvori.",
    whatsapp: "Otvori WhatsApp", email: "Otvori e-mail", emailChannel: "E-mail", soon: "uskoro", placeholder: "Kontakt podaci su u pripremi. Ovo je pregled upita; slanje još nije dostupno.", partialPlaceholder: "Jedan kontakt kanal je još u pripremi. Možete koristiti dostupni kanal.", javascriptRequired: "Za pripremu upita uključite JavaScript u svom pregledniku.",
    messageTitle: "Upit za rad u Sloveniji", privacyTitle: "Privatnost", back: "Nazad na početnu", privacyIntro: "Vaši podaci ostaju pod vašom kontrolom.",
    privacySections: [
      ["Kako radi obrazac", "Podaci koje unesete koriste se za sastavljanje pregleda poruke u vašem pregledniku. Ova stranica ih ne pohranjuje u bazu podataka i ne šalje ih automatski."],
      ["WhatsApp i e-mail", "Kada je kontakt kanal dostupan, otvaranjem WhatsAppa ili e-mail aplikacije prenosite sadržaj poruke u odabranu aplikaciju. Slanje potvrđujete sami. Na daljnju obradu primjenjuju se pravila te usluge i primatelja."],
      ["Podaci za prvi upit", "Dovoljni su ime, državljanstvo i kratak opis vašeg iskustva i situacije. Za poslovni upit dodajte naziv kompanije. Ne šaljite brojeve pasoša, lične dokumente, dokumente kandidata, bankovne podatke ili druge osjetljive informacije."],
      ["Prije javnog pokretanja", "Naziv pružatelja usluge, poslovni kontakt i potpune informacije o obradi primljenih upita bit će dodani prije javnog pokretanja. Dostupnost kontakt kanala prikazana je u pregledu upita."],
    ],
  },
  rs: {
    menu: "Otvori meni", close: "Zatvori meni", destination: "Slovenija", origin: "Srbija",
    journey: "Vaš novi početak", journeyNote: "Od prvog pitanja do sledećeg koraka.", support: "Podrška na vašem jeziku",
    explore: "Izaberite svoje tržište", optional: "neobavezno", ready: "Vaš upit je spreman", edit: "Izmeni upit",
    prepareNote: "Upit prvo pregledate. Ništa se ne šalje automatski.",
    review: "Proverite poruku, a zatim izaberite kanal. Poruku šaljete sami u aplikaciji koja se otvori.",
    whatsapp: "Otvori WhatsApp", email: "Otvori e-mail", emailChannel: "E-mail", soon: "uskoro", placeholder: "Kontakt podaci su u pripremi. Ovo je pregled upita; slanje još nije dostupno.", partialPlaceholder: "Jedan kontakt kanal je još u pripremi. Možete koristiti dostupni kanal.", javascriptRequired: "Za pripremu upita uključite JavaScript u svom pregledaču.",
    messageTitle: "Upit za rad u Sloveniji", privacyTitle: "Privatnost", back: "Nazad na početnu", privacyIntro: "Vaši podaci ostaju pod vašom kontrolom.",
    privacySections: [
      ["Kako radi obrazac", "Podaci koje unesete koriste se za sastavljanje pregleda poruke u vašem pregledaču. Ova stranica ih ne čuva u bazi podataka i ne šalje ih automatski."],
      ["WhatsApp i e-mail", "Kada je kontakt kanal dostupan, otvaranjem WhatsAppa ili e-mail aplikacije prenosite sadržaj poruke u izabranu aplikaciju. Slanje potvrđujete sami. Na dalju obradu primenjuju se pravila te usluge i primaoca."],
      ["Podaci za prvi upit", "Dovoljni su ime, državljanstvo i kratak opis vašeg iskustva i situacije. Za poslovni upit dodajte naziv kompanije. Ne šaljite brojeve pasoša, lične dokumente, dokumente kandidata, bankovne podatke ili druge osetljive informacije."],
      ["Pre javnog pokretanja", "Naziv pružaoca usluge, poslovni kontakt i potpune informacije o obradi primljenih upita biće dodati pre javnog pokretanja. Dostupnost kontakt kanala prikazana je u pregledu upita."],
    ],
  },
  si: {
    menu: "Odpri meni", close: "Zapri meni", destination: "Slovenija", origin: "Vaš naslednji korak",
    journey: "Vaš novi začetek", journeyNote: "Od prvega vprašanja do naslednjega koraka.", support: "Podpora v vašem jeziku",
    explore: "Izberite svoj trg", optional: "neobvezno", ready: "Vaše povpraševanje je pripravljeno", edit: "Uredi povpraševanje",
    prepareNote: "Povpraševanje najprej pregledate. Nič se ne pošlje samodejno.",
    review: "Preverite sporočilo in izberite kanal. Sporočilo pošljete sami v aplikaciji, ki se odpre.",
    whatsapp: "Odpri WhatsApp", email: "Odpri e-pošto", emailChannel: "E-pošta", soon: "kmalu", placeholder: "Kontaktni podatki so v pripravi. To je predogled povpraševanja; pošiljanje še ni na voljo.", partialPlaceholder: "En kontaktni kanal je še v pripravi. Uporabite lahko razpoložljivi kanal.", javascriptRequired: "Za pripravo povpraševanja omogočite JavaScript v brskalniku.",
    messageTitle: "Povpraševanje o delu v Sloveniji", privacyTitle: "Zasebnost", back: "Nazaj na začetno stran", privacyIntro: "Vaši podatki ostajajo pod vašim nadzorom.",
    privacySections: [
      ["Kako deluje obrazec", "Vneseni podatki se uporabijo za pripravo predogleda sporočila v vašem brskalniku. Ta stran jih ne shranjuje v podatkovno zbirko in jih ne pošilja samodejno."],
      ["WhatsApp in e-pošta", "Ko je kontaktni kanal na voljo, z odprtjem WhatsAppa ali e-poštne aplikacije prenesete vsebino sporočila v izbrano aplikacijo. Pošiljanje potrdite sami. Za nadaljnjo obdelavo veljajo pravila te storitve in prejemnika."],
      ["Podatki za prvo povpraševanje", "Zadostujejo ime, državljanstvo in kratek opis vaših izkušenj in položaja. Pri poslovnem povpraševanju dodajte naziv podjetja. Ne pošiljajte številk potnih listov, osebnih dokumentov, dokumentov kandidatov, bančnih ali drugih občutljivih podatkov."],
      ["Pred javno objavo", "Naziv ponudnika storitve, poslovni kontakt in popolne informacije o obdelavi prejetih povpraševanj bodo dodani pred javno objavo. Razpoložljivost kontaktnih kanalov je prikazana v predogledu povpraševanja."],
    ],
  },
} satisfies Record<MarketKey, object>;
