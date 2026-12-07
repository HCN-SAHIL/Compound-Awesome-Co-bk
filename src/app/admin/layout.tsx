import { requireAdmin } from '@/lib/auth/admin-guard';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Server-verified auth + user_roles + MFA AAL2 check before rendering any admin UI
  await requireAdmin({ requireMfa: true });
  return <div className="min-h-screen bg-zinc-950 text-zinc-100">{children}</div>;
}
