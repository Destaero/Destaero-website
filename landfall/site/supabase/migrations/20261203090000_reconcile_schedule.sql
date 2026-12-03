-- =====================================================================
-- Destaero: the scheduled job, run from the database every 5 minutes
-- Vercel's free plan runs cron jobs only once a day (vercel.json keeps
-- that daily run as a backup), so pg_cron calls the job's route
-- (GET /api/cron/reconcile, server/bookings/reconcile.ts) every 5
-- minutes through pg_net instead.
-- The site's address and the CRON_SECRET live in Supabase Vault, never in
-- this file. Set them once per project (SQL editor), and again whenever
-- the domain or the secret changes:
--   select vault.create_secret('https://<site address>', 'app_url');
--   select vault.create_secret('<CRON_SECRET>', 'cron_secret');
-- To change one later: select vault.update_secret(id, '<new value>')
-- with the id from vault.secrets. Until both exist the job does nothing.
-- Runs and errors: cron.job_run_details and net._http_response.
-- =====================================================================

create extension if not exists pg_cron;
create extension if not exists pg_net;

create or replace function public.run_reconcile()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  site text;
  secret text;
begin
  select decrypted_secret into site from vault.decrypted_secrets where name = 'app_url';
  select decrypted_secret into secret from vault.decrypted_secrets where name = 'cron_secret';
  if site is null or secret is null then
    return;
  end if;
  perform net.http_get(
    url := rtrim(site, '/') || '/api/cron/reconcile',
    headers := jsonb_build_object('Authorization', 'Bearer ' || secret),
    timeout_milliseconds := 120000
  );
end;
$$;

-- only the scheduler (the postgres role) runs it; never the browser's roles
revoke all on function public.run_reconcile() from public, anon, authenticated;

-- cron.schedule replaces a job of the same name, so this is safe to run twice
select cron.schedule('reconcile', '*/5 * * * *', 'select public.run_reconcile()');
