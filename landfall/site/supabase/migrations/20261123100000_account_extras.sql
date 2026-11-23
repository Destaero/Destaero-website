-- =====================================================================
-- Landfall: round 6 account extras
-- - account_details: the fuller profile (date of birth, gender, address,
--   emergency contact, seat and home airport, loyalty numbers, mail
--   preferences). One row per profile. Plain preferences live in
--   `details` (jsonb). Identity numbers (passport, Known Traveler Number,
--   Redress) are never stored in clear text: the app seals them with
--   server/crypto.ts seal() (AES-256-GCM) into `sensitive_enc`, and the
--   browser only ever sees a masked form (the last 4 characters).
-- - saved_items: the Trips > Saved list (flights, stays and destinations a
--   customer hearts). `payload` is the small card the list shows, written
--   by the server after validation.
-- Same model as the core schema: RLS on, the server writes with the secret
-- key after validating; customers may read and change only their own rows.
-- =====================================================================

create table public.account_details (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  details jsonb not null default '{}'::jsonb check (pg_column_size(details) < 16384),
  sensitive_enc text check (sensitive_enc is null or char_length(sensitive_enc) < 8192),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.account_details is 'Fuller customer profile. details: preferences as jsonb. sensitive_enc: identity numbers sealed by the app, never clear text.';

create trigger account_details_set_updated_at
  before update on public.account_details
  for each row execute function public.set_updated_at();

create table public.saved_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  kind text not null check (kind in ('flight', 'stay', 'destination')),
  item_key text not null check (char_length(item_key) between 1 and 300),
  payload jsonb not null default '{}'::jsonb check (pg_column_size(payload) < 4096),
  created_at timestamptz not null default now(),
  unique (user_id, kind, item_key)
);
create index saved_items_user_idx on public.saved_items (user_id, created_at desc);

alter table public.account_details enable row level security;
alter table public.saved_items enable row level security;

revoke all on public.account_details, public.saved_items from anon, authenticated;
grant all on public.account_details, public.saved_items to service_role;

grant select, insert, update, delete on public.account_details to authenticated;
create policy "account_details: own row" on public.account_details
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

grant select, insert, delete on public.saved_items to authenticated;
create policy "saved_items: own rows" on public.saved_items
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
