export const BLOG_SOURCES_RETRIEVED_DATE = "2026-11-29";

export type BlogSource = {
  id: string;
  label: string;
  url: string;
  accessedAt: string;
  retrievedDate: string;
};

export type BlogSourceId = "govEmployment" | "essSinglePermit" | "govEntryResidence";

export const blogSources: Record<string, BlogSource> = {
  govEmployment: {
    id: "govEmployment",
    label: "GOV.SI — Employment and work of foreign nationals",
    url: "https://www.gov.si/en/topics/employment-and-work-of-foreign-nationals/",
    retrievedDate: BLOG_SOURCES_RETRIEVED_DATE,
    accessedAt: BLOG_SOURCES_RETRIEVED_DATE,
  },
  essSinglePermit: {
    id: "essSinglePermit",
    label: "Zavod RS za zaposlovanje — Enotno dovoljenje",
    url: "https://www.ess.gov.si/iskalci-zaposlitve/zaposlitev-tujih-drzavljanov/delo-v-sloveniji/enotno-dovoljenje/",
    retrievedDate: BLOG_SOURCES_RETRIEVED_DATE,
    accessedAt: BLOG_SOURCES_RETRIEVED_DATE,
  },
  govEntryResidence: {
    id: "govEntryResidence",
    label: "GOV.SI — Entry and residence",
    url: "https://www.gov.si/en/topics/entry-and-residence/",
    retrievedDate: BLOG_SOURCES_RETRIEVED_DATE,
    accessedAt: BLOG_SOURCES_RETRIEVED_DATE,
  },
};

export function getBlogSources(ids: readonly string[]): BlogSource[] {
  return ids.flatMap((id) => Object.hasOwn(blogSources, id) ? [blogSources[id]] : []);
}
