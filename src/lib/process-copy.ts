import type { MarketKey } from "./markets";

interface JourneyCopy {
  label: string;
  stages: [string, string, string];
}

export const processCopy: Record<MarketKey, JourneyCopy> = {
  ba: { label: "Prikaz koraka", stages: ["Prvi upit", "Razgovor", "Dogovor"] },
  rs: { label: "Prikaz koraka", stages: ["Prvi upit", "Razgovor", "Dogovor"] },
  si: { label: "Prikaz korakov", stages: ["Prvo povpraševanje", "Pogovor", "Dogovor"] },
};
