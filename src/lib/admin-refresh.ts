import { createClientComponent } from '@/lib/supabase/client';

/** À appeler après chaque modification : le site public se met à jour sans attendre. */
export async function refreshSite() {
  try {
    const { data } = await createClientComponent().auth.getSession();
    const token = data.session?.access_token;
    if (!token) return;
    await fetch('/api/revalidate', { method: 'POST', headers: { Authorization: `Bearer ${token}` } });
  } catch {
    // Pas bloquant : le site se mettra à jour tout seul dans l'heure.
  }
}
