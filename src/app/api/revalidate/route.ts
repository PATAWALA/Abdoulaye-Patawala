import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createPublicClient } from '@/lib/supabase/public';

/**
 * Rafraîchit tout de suite le site public après une modification dans l'admin.
 * Réservé à une personne connectée : la clé de session est vérifiée auprès de Supabase.
 */
export async function POST(request: Request) {
  const token = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) return NextResponse.json({ ok: false }, { status: 401 });

  const { data, error } = await createPublicClient().auth.getUser(token);
  if (error || !data.user) return NextResponse.json({ ok: false }, { status: 401 });

  revalidatePath('/', 'layout');
  return NextResponse.json({ ok: true });
}
