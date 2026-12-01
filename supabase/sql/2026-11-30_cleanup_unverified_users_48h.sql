-- Enable pg_cron for scheduled maintenance
CREATE EXTENSION IF NOT EXISTS pg_cron WITH SCHEMA extensions;

-- Schedule daily cleanup (03:00 UTC) of unverified auth.users older than 48 hours
SELECT cron.schedule(
  'cleanup-unverified-users-48h',
  '0 3 * * *',
  $$
  DELETE FROM auth.users
  WHERE email_confirmed_at IS NULL
    AND created_at < now() - interval '48 hours';
  $$
);
