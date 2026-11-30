import { markets, type MarketKey } from "@/lib/markets";
import { parseContacts } from "@/lib/contact";
import { createSupabaseAdmin } from "@/integrations/supabase/client.server";
import { requireAdmin } from "./auth";
import type { AuditEntry, SharedSettings } from "./types";

export type { AuditEntry, SharedSettings } from "./types";

/** A read-only view of public deployment settings, never Supabase credentials. */
export function getPublicSettings(): SharedSettings {
  const contacts = parseContacts(import.meta.env.VITE_PUBLIC_WHATSAPP_NUMBER, import.meta.env.VITE_PUBLIC_BUSINESS_EMAIL);
  return { brand: markets.ba.brand, whatsapp: contacts.whatsapp ?? "", email: contacts.email ?? "", origin: "" };
}

export async function getAdminAudit(market?: MarketKey, limit = 50): Promise<AuditEntry[]> {
  await requireAdmin();
  let query = createSupabaseAdmin().from("admin_activity").select("id,actor,action,entity,market,summary,created_at").order("id", { ascending: false }).limit(Math.min(Math.max(limit, 1), 100));
  if (market) query = query.eq("market", market);
  const { data, error } = await query;
  if (error) throw new Error("Access history is temporarily unavailable.");
  return (data ?? []).map((row) => ({ id: Number(row.id), actor: row.actor, action: row.action, entity: row.entity, market: row.market, summary: row.summary, createdAt: row.created_at }));
}
