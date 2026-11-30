export interface AdminUser { id: string; email: string }
export interface SharedSettings { brand: string; whatsapp: string; email: string; origin: string }
export interface AuditEntry { id: number; actor: string; action: string; entity: string; market: string | null; summary: string; createdAt: string }
