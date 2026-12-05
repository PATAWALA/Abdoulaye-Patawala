import { createClient } from '@supabase/supabase-js';

/**
 * Client Supabase pour les données publiques (projets, articles) lues côté serveur.
 * N'utilise pas les cookies : les pages restent statiques et se revalident (ISR).
 */
export const createPublicClient = () =>
  createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
