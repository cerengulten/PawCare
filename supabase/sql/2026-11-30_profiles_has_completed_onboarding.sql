-- Add has_completed_onboarding to public.profiles if not exists
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS has_completed_onboarding BOOLEAN DEFAULT false;

-- Backfill existing active profiles as having completed onboarding
UPDATE public.profiles
SET has_completed_onboarding = true
WHERE (username IS NOT NULL OR full_name IS NOT NULL)
  AND (has_completed_onboarding IS NULL OR has_completed_onboarding = false);
