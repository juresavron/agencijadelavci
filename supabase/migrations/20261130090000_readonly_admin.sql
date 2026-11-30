-- Independent agency project. No data, keys or identity is copied from Onlyworld.
-- Supabase Auth owns passwords. Only a trusted project operator grants admin roles.
create table public.admin_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  enabled boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.admin_sessions (
  token_hash text primary key check (token_hash ~ '^[a-f0-9]{64}$'),
  user_id uuid not null references auth.users(id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index admin_sessions_expiry on public.admin_sessions(expires_at);

create table public.admin_login_attempts (
  bucket text primary key,
  count integer not null default 0 check (count >= 0),
  window_started_at timestamptz not null default now(),
  locked_until timestamptz
);

create table public.admin_activity (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  actor text not null,
  action text not null check (action in ('admin.signed_in', 'admin.signed_out')),
  entity text not null default 'session',
  market text check (market is null or market in ('ba', 'rs', 'si')),
  summary text not null,
  created_at timestamptz not null default now()
);
create index admin_activity_created on public.admin_activity(created_at desc);

alter table public.admin_roles enable row level security;
alter table public.admin_sessions enable row level security;
alter table public.admin_login_attempts enable row level security;
alter table public.admin_activity enable row level security;

-- Session hashes and throttle buckets are service-only. An authenticated user
-- cannot promote themself, forge audit events or inspect somebody else's token.
revoke all on public.admin_roles, public.admin_sessions, public.admin_login_attempts, public.admin_activity from public, anon, authenticated;
grant select on public.admin_roles to authenticated;
create policy "Read own administrator role" on public.admin_roles for select to authenticated using (user_id = auth.uid());
grant select on public.admin_activity to authenticated;
create policy "Administrators read access history" on public.admin_activity for select to authenticated using (
  exists (select 1 from public.admin_roles where user_id = auth.uid() and enabled)
);
grant all on public.admin_roles, public.admin_sessions, public.admin_login_attempts, public.admin_activity to service_role;
grant usage, select on sequence public.admin_activity_id_seq to service_role;

-- Row locks reserve attempts before password verification and prevent concurrent
-- requests from racing the persistent five-attempt / 15-minute account limit.
create function public.admin_reserve_login_attempt(email_hash text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  v_now timestamptz := clock_timestamp();
  v_global public.admin_login_attempts%rowtype;
  v_email public.admin_login_attempts%rowtype;
begin
  if email_hash !~ '^[a-f0-9]{64}$' then return false; end if;
  insert into public.admin_login_attempts(bucket) values ('global'), ('email:' || email_hash) on conflict do nothing;
  select * into v_global from public.admin_login_attempts where bucket = 'global' for update;
  delete from public.admin_login_attempts where bucket <> 'global' and bucket <> 'email:' || email_hash
    and window_started_at < v_now - interval '1 day' and coalesce(locked_until, v_now) <= v_now;
  select * into v_email from public.admin_login_attempts where bucket = 'email:' || email_hash for update;
  if v_global.window_started_at <= v_now - interval '15 minutes' and coalesce(v_global.locked_until, v_now) <= v_now then
    update public.admin_login_attempts set count = 0, window_started_at = v_now, locked_until = null where bucket = 'global' returning * into v_global;
  end if;
  if v_email.window_started_at <= v_now - interval '15 minutes' and coalesce(v_email.locked_until, v_now) <= v_now then
    update public.admin_login_attempts set count = 0, window_started_at = v_now, locked_until = null where bucket = 'email:' || email_hash returning * into v_email;
  end if;
  if v_global.locked_until > v_now or v_email.locked_until > v_now or v_global.count >= 60 or v_email.count >= 5 then return false; end if;
  update public.admin_login_attempts set count = count + 1,
    locked_until = case when count + 1 >= 60 then v_now + interval '15 minutes' else null end where bucket = 'global';
  update public.admin_login_attempts set count = count + 1,
    locked_until = case when count + 1 >= 5 then v_now + interval '15 minutes' else null end where bucket = 'email:' || email_hash;
  return true;
end;
$$;

-- Session issuance and its factual audit event commit together. Granting a role
-- remains a separate trusted-operator action, never a login/bootstrap side effect.
create function public.admin_start_session(p_user_id uuid, p_token_hash text, p_previous_hash text, p_email_hash text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare v_email text;
begin
  if p_token_hash !~ '^[a-f0-9]{64}$' or p_email_hash !~ '^[a-f0-9]{64}$' then return false; end if;
  select u.email into v_email from auth.users u join public.admin_roles r on r.user_id = u.id where u.id = p_user_id and r.enabled;
  if v_email is null then return false; end if;
  delete from public.admin_sessions where expires_at <= now() or token_hash = p_previous_hash;
  insert into public.admin_sessions(token_hash, user_id, expires_at) values (p_token_hash, p_user_id, now() + interval '8 hours');
  insert into public.admin_activity(actor_id, actor, action, summary) values (p_user_id, v_email, 'admin.signed_in', 'Administrator signed in.');
  delete from public.admin_login_attempts where bucket = 'email:' || p_email_hash;
  return true;
end;
$$;

create function public.admin_end_session(p_token_hash text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare v_user_id uuid; v_email text;
begin
  delete from public.admin_sessions where token_hash = p_token_hash returning user_id into v_user_id;
  if v_user_id is null then return false; end if;
  select email into v_email from auth.users where id = v_user_id;
  insert into public.admin_activity(actor_id, actor, action, summary) values (v_user_id, coalesce(v_email, 'Former administrator'), 'admin.signed_out', 'Administrator signed out.');
  return true;
end;
$$;

revoke all on function public.admin_reserve_login_attempt(text), public.admin_start_session(uuid, text, text, text), public.admin_end_session(text) from public, anon, authenticated;
grant execute on function public.admin_reserve_login_attempt(text), public.admin_start_session(uuid, text, text, text), public.admin_end_session(text) to service_role;

-- Password resets in Supabase Auth also revoke this application's independent
-- cookie sessions; an old opaque cookie must not survive a credential reset.
create function public.admin_revoke_password_sessions() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.encrypted_password is distinct from old.encrypted_password then
    delete from public.admin_sessions where user_id = new.id;
  end if;
  return new;
end;
$$;
revoke all on function public.admin_revoke_password_sessions() from public, anon, authenticated;
create trigger admin_revoke_password_sessions after update of encrypted_password on auth.users
for each row execute function public.admin_revoke_password_sessions();
