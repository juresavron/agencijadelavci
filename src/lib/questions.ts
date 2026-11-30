import type { MarketKey } from "./markets";

type Question = { question: string; answer: string };

export interface Questions {
  label: string;
  title: string;
  items: [Question, Question, Question];
}

export const questions: Record<MarketKey, Questions> = {
  ba: {
    label: "Dobro je znati",
    title: "Česta pitanja",
    items: [
      {
        question: "Mogu li vam se javiti ako još nemam posao?",
        answer: "Da. Pomažemo vam razjasniti uslove za rad u Sloveniji i šta pripremiti prije dogovora s poslodavcem. U prvom razgovoru prolazimo kroz vašu situaciju i pitanja o dozvoli i boravku.",
      },
      {
        question: "Koliko traje postupak i koliko košta podrška?",
        answer: "Trajanje zavisi od vašeg slučaja, dokumentacije i nadležnih organa. Obim podrške i eventualnu naknadu dogovaramo prije početka usluge. Ne obećavamo određeni rok ni odobrenje dozvole.",
      },
      {
        question: "Trebam li odmah poslati pasoš?",
        answer: "Ne. Za prvi upit dovoljni su ime, državljanstvo i kratak opis situacije. Nemojte slati pasoš, brojeve dokumenata ili druge osjetljive podatke. O potrebnoj dokumentaciji razgovaramo naknadno.",
      },
    ],
  },
  rs: {
    label: "Dobro je znati",
    title: "Česta pitanja",
    items: [
      {
        question: "Mogu li da vam se javim ako još nemam posao?",
        answer: "Da. Pomažemo vam da razjasnite uslove za rad u Sloveniji i šta da pripremite pre dogovora s poslodavcem. U prvom razgovoru prolazimo kroz vašu situaciju i pitanja o dozvoli i boravku.",
      },
      {
        question: "Koliko traje postupak i koliko košta podrška?",
        answer: "Trajanje zavisi od vašeg slučaja, dokumentacije i nadležnih organa. Obim podrške i eventualnu naknadu dogovaramo pre početka usluge. Ne obećavamo određeni rok ni odobrenje dozvole.",
      },
      {
        question: "Da li treba odmah da pošaljem pasoš?",
        answer: "Ne. Za prvi upit dovoljni su ime, državljanstvo i kratak opis situacije. Nemojte slati pasoš, brojeve dokumenata ili druge osetljive podatke. O potrebnoj dokumentaciji razgovaramo naknadno.",
      },
    ],
  },
  si: {
    label: "Dobro je vedeti",
    title: "Pogosta vprašanja",
    items: [
      {
        question: "Se lahko obrnem na vas, če zaposlitve še nimam?",
        answer: "Da. Pomagamo vam razjasniti pogoje za delo v Sloveniji in kaj pripraviti pred dogovorom z delodajalcem. V prvem pogovoru pregledamo vaše okoliščine in vprašanja o dovoljenju in prebivanju.",
      },
      {
        question: "Kako dolgo traja postopek in koliko stane podpora?",
        answer: "Trajanje je odvisno od vašega primera, dokumentacije in pristojnih organov. Obseg podpore in morebitno plačilo dogovorimo pred začetkom storitve. Ne zagotavljamo določenega roka ali odobritve dovoljenja.",
      },
      {
        question: "Moram takoj poslati potni list?",
        answer: "Ne. Za prvo povpraševanje zadostujejo ime, državljanstvo in kratek opis okoliščin. Ne pošiljajte potnega lista, številk dokumentov ali drugih občutljivih podatkov. O potrebni dokumentaciji se pogovorimo pozneje.",
      },
    ],
  },
};
