/** Tables owned by this application; Auth users are managed by Supabase Auth. */
export interface Database {
  public: {
    Tables: {
      admin_roles: {
        Row: { user_id: string; enabled: boolean; created_at: string };
        Insert: { user_id: string; enabled?: boolean; created_at?: string };
        Update: { enabled?: boolean };
        Relationships: [];
      };
      admin_sessions: {
        Row: { token_hash: string; user_id: string; expires_at: string; created_at: string };
        Insert: { token_hash: string; user_id: string; expires_at: string; created_at?: string };
        Update: never;
        Relationships: [];
      };
      admin_activity: {
        Row: { id: number; actor_id: string | null; actor: string; action: string; entity: string; market: string | null; summary: string; created_at: string };
        Insert: never;
        Update: never;
        Relationships: [];
      };
      admin_login_attempts: {
        Row: { bucket: string; count: number; window_started_at: string; locked_until: string | null };
        Insert: never;
        Update: never;
        Relationships: [];
      };
    };
    Views: Record<never, never>;
    Functions: {
      admin_reserve_login_attempt: { Args: { email_hash: string }; Returns: boolean };
      admin_start_session: { Args: { p_user_id: string; p_token_hash: string; p_previous_hash: string | null; p_email_hash: string }; Returns: boolean };
      admin_end_session: { Args: { p_token_hash: string }; Returns: boolean };
    };
    Enums: Record<never, never>;
    CompositeTypes: Record<never, never>;
  };
}
