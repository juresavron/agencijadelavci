import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import type { MarketKey } from "@/lib/markets";
import { ui } from "@/lib/interface";
import "@/styles/whatsapp-placeholder.css";

export function WhatsAppPlaceholder({ market }: { market: MarketKey }) {
  const [dismissed, setDismissed] = useState(false);
  const [interactive, setInteractive] = useState(false);
  useEffect(() => setInteractive(true), []);
  if (dismissed) return null;
  const label = `WhatsApp — ${ui[market].soon}`;
  const dismissLabel = {
    ba: "Zatvori obavijest o WhatsAppu",
    rs: "Zatvori obaveštenje o WhatsAppu",
    si: "Zapri obvestilo o WhatsAppu",
  }[market];
  return <aside className="whatsapp-placeholder" aria-label={label}>
    <MessageCircle size={23} strokeWidth={1.7} aria-hidden="true" />
    <span className="whatsapp-placeholder-label">WhatsApp</span>
    <span className="whatsapp-placeholder-status">{ui[market].soon}</span>
    <button className="whatsapp-placeholder-dismiss" type="button" aria-label={dismissLabel} title={dismissLabel} disabled={!interactive} onClick={() => setDismissed(true)}><X size={18} strokeWidth={1.8} aria-hidden="true" /></button>
  </aside>;
}
