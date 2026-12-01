import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { Profile } from '../../types';

// Takes the already-resolved user id from the caller (AuthedApp's `session.user.id`)
// instead of independently calling supabase.auth.getSession() on mount — see
// lib/hooks/useDogs.ts's top comment for why: getSession() can hit the network to
// refresh a near-expiry token, which can race a cold app launch. Write calls below still
// read the session fresh since they're triggered by a user action, not a cold start.
export function useProfile(userId: string) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, [userId]);

  async function fetchProfile() {
    setLoading(true);
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();
    if (!error) setProfile(data);
    setLoading(false);
  }

  async function completeOnboarding(fullName: string, username: string, avatarUrl?: string | null) {
    const { data, error } = await supabase
      .from('profiles')
      .upsert({
        id: userId,
        full_name: fullName,
        username,
        has_completed_onboarding: true,
        ...(avatarUrl ? { avatar_url: avatarUrl } : {}),
      })
      .select()
      .single();
    if (!error && data) setProfile(data);
    return { data, error };
  }

  async function markTourCompletedInCloud() {
    const { data, error } = await supabase
      .from('profiles')
      .update({ has_completed_onboarding: true })
      .eq('id', userId)
      .select()
      .single();
    if (!error && data) setProfile(data);
    return { error };
  }

  // Read-only: does not touch profile/loading state, since it fires
  // repeatedly while the user is still typing, not just on save.
  async function checkUsernameAvailable(username: string) {
    const { data, error } = await supabase.rpc('is_username_available', { candidate: username });
    if (error) return { available: false, error };
    return { available: Boolean(data), error: null };
  }

  async function updateProfile(updates: Partial<Pick<Profile, 'full_name' | 'username' | 'avatar_url'>>) {
    // Upsert, not update: a `profiles` row always exists via the signup trigger,
    // but upsert keeps this consistent with completeOnboarding above.
    try {
      const timeoutPromise = new Promise<{ data: null; error: { message: string } }>((resolve) =>
        setTimeout(() => resolve({ data: null, error: { message: 'Request timed out. Please try again.' } }), 15000)
      );
      const queryPromise = supabase
        .from('profiles')
        .upsert({ id: userId, ...updates })
        .select()
        .single();
      const { data, error } = await Promise.race([queryPromise, timeoutPromise]);
      if (!error && data) setProfile(data);
      return { error };
    } catch (err: any) {
      return { error: { message: err?.message || 'Could not update profile.' } };
    }
  }

  return { profile, loading, completeOnboarding, markTourCompletedInCloud, checkUsernameAvailable, updateProfile, refetch: fetchProfile };
}
