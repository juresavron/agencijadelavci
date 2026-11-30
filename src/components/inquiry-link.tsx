import Link from "./site-link";
import { ChevronRight } from "lucide-react";
import type { MarketKey } from "@/lib/markets";
import type { AudienceKey } from "@/lib/audiences";

export function InquiryLink({ market, topic, audience, children, className = "text-link", ariaLabel, showArrow = true }: { market: MarketKey; topic?: "work" | "permit"; audience?: AudienceKey; children: React.ReactNode; className?: string; ariaLabel?: string; showArrow?: boolean }) {
  const query = new URLSearchParams();
  if (audience) query.set("za", audience);
  if (topic && audience !== "employer") query.set("tema", topic);
  const suffix = query.toString();
  return <Link className={className} href={`/${market}/upit${suffix ? `?${suffix}` : ""}`} aria-label={ariaLabel}>{children}{showArrow && <ChevronRight size={17} aria-hidden="true" />}</Link>;
}
