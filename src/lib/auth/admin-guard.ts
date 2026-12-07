import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function requireAdmin(options?: { requireMfa?: boolean }) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    redirect('/account');
  }
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login?next=/admin');
  }

  const { data: roleRow, error: roleError } = await supabase
    .from('user_roles')
    .select('role')
    .eq('user_id', user.id)
    .eq('role', 'admin')
    .maybeSingle();

  if (roleError || !roleRow) {
    redirect('/');
  }

  const enforceMfa = options?.requireMfa ?? process.env.REQUIRE_ADMIN_MFA === 'true';
  if (enforceMfa) {
    const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (aal && aal.nextLevel === 'aal2' && aal.currentLevel !== 'aal2') {
      redirect('/login?mfa=required');
    }
  }

  return { user, supabase };
}
