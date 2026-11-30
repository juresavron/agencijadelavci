import type { MarketKey } from "./markets";

// A date-only content record must render identically in small-ICU Node builds,
// Workers and browsers. Locale fallback data varies between those runtimes.
const months: Record<MarketKey, readonly string[]> = {
  ba: ["januar", "februar", "mart", "april", "maj", "juni", "juli", "august", "septembar", "oktobar", "novembar", "decembar"],
  rs: ["januar", "februar", "mart", "april", "maj", "jun", "jul", "avgust", "septembar", "oktobar", "novembar", "decembar"],
  si: ["januar", "februar", "marec", "april", "maj", "junij", "julij", "avgust", "september", "oktober", "november", "december"],
};

export function formatBlogDate(market: MarketKey, isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${day}. ${months[market][month - 1]} ${year}${market === "si" ? "" : "."}`;
}
