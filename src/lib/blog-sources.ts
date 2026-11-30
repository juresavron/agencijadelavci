import type { MarketKey } from "./markets";

export const BLOG_SOURCES_RETRIEVED_DATE = "2026-11-29";

export type BlogSource = {
  id: string;
  label: string;
  url: string;
  accessedAt: string;
  retrievedDate: string;
  language: "en" | "sl";
};
export type LocalizedBlogSource = BlogSource & {
  languageLabel: string;
  newTabHint: string;
};

export type BlogSourceId = "govEmployment" | "essSinglePermit" | "govEntryResidence";

export const blogSources: Record<string, BlogSource> = {
  govEmployment: {
    id: "govEmployment",
    label: "GOV.SI — Employment and work of foreign nationals",
    url: "https://www.gov.si/en/topics/employment-and-work-of-foreign-nationals/",
    language: "en",
    retrievedDate: BLOG_SOURCES_RETRIEVED_DATE,
    accessedAt: BLOG_SOURCES_RETRIEVED_DATE,
  },
  essSinglePermit: {
    id: "essSinglePermit",
    label: "Zavod RS za zaposlovanje — Enotno dovoljenje",
    url: "https://www.ess.gov.si/iskalci-zaposlitve/zaposlitev-tujih-drzavljanov/delo-v-sloveniji/enotno-dovoljenje/",
    language: "sl",
    retrievedDate: BLOG_SOURCES_RETRIEVED_DATE,
    accessedAt: BLOG_SOURCES_RETRIEVED_DATE,
  },
  govEntryResidence: {
    id: "govEntryResidence",
    label: "GOV.SI — Entry and residence",
    url: "https://www.gov.si/en/topics/entry-and-residence/",
    language: "en",
    retrievedDate: BLOG_SOURCES_RETRIEVED_DATE,
    accessedAt: BLOG_SOURCES_RETRIEVED_DATE,
  },
};

const sourceCopy: Record<MarketKey, {
  labels: Record<BlogSourceId, string>;
  languages: Record<BlogSource["language"], string>;
  newTabHint: string;
}> = {
  ba: {
    labels: {
      govEmployment: "GOV.SI — Zapošljavanje i rad stranaca",
      essSinglePermit: "Zavod RS za zaposlovanje — Jedinstvena dozvola za boravak i rad",
      govEntryResidence: "GOV.SI — Ulazak i boravak",
    },
    languages: { en: "Na engleskom", sl: "Na slovenskom" },
    newTabHint: "Otvara se u novoj kartici",
  },
  rs: {
    labels: {
      govEmployment: "GOV.SI — Zapošljavanje i rad stranaca",
      essSinglePermit: "Zavod RS za zaposlovanje — Jedinstvena dozvola za boravak i rad",
      govEntryResidence: "GOV.SI — Ulazak i boravak",
    },
    languages: { en: "Na engleskom", sl: "Na slovenačkom" },
    newTabHint: "Otvara se u novoj kartici",
  },
  si: {
    labels: {
      govEmployment: "GOV.SI — Zaposlovanje in delo tujcev",
      essSinglePermit: "Zavod RS za zaposlovanje — Enotno dovoljenje za prebivanje in delo",
      govEntryResidence: "GOV.SI — Vstop in prebivanje",
    },
    languages: { en: "V angleščini", sl: "V slovenščini" },
    newTabHint: "Odpre se v novem zavihku",
  },
};

export function getBlogSources(ids: readonly string[]): BlogSource[];
export function getBlogSources(ids: readonly string[], market: MarketKey): LocalizedBlogSource[];
export function getBlogSources(ids: readonly string[], market?: MarketKey): BlogSource[] | LocalizedBlogSource[] {
  const sources = ids.flatMap((id) => Object.hasOwn(blogSources, id) ? [blogSources[id]] : []);
  if (!market) return sources;
  const copy = sourceCopy[market];
  return sources.map((source) => ({
    ...source,
    label: copy.labels[source.id as BlogSourceId],
    languageLabel: copy.languages[source.language],
    newTabHint: copy.newTabHint,
  }));
}
