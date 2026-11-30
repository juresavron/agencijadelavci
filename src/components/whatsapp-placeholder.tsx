import { MessageCircle } from "lucide-react";
import type { MarketKey } from "@/lib/markets";
import { ui } from "@/lib/interface";
import "@/styles/whatsapp-placeholder.css";

export function WhatsAppPlaceholder({ market }: { market: MarketKey }) {
  const label = `WhatsApp — ${ui[market].soon}`;
  return <button className="whatsapp-placeholder" type="button" disabled aria-label={label} title={label}>
    <MessageCircle size={23} strokeWidth={1.7} aria-hidden="true" />
    <span className="whatsapp-placeholder-label">WhatsApp</span>
    <span className="whatsapp-placeholder-status">{ui[market].soon}</span>
  </button>;
}
