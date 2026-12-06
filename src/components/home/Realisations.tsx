import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import Sheet from './Sheet';

interface Project {
  id: number;
  slug: string | null;
  title: string;
  category: string;
  image_url: string;
  result: string | null;
}

// Projets mis en avant sur l'accueil, dans cet ordre (recherche par nom).
const FEATURED = ['apiad', 'oda sources'];

async function getProjects(): Promise<Project[]> {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const { data } = await supabase
      .from('projects')
      .select('id, slug, title, category, image_url, result')
      .order('created_at', { ascending: false })
      .limit(20);
    const all = (data as Project[]) ?? [];

    const picked = FEATURED.map((name) =>
      all.find((p) => p.title.toLowerCase().includes(name))
    ).filter((p): p is Project => Boolean(p));

    // Complète avec les plus récents si un projet mis en avant est introuvable
    for (const p of all) {
      if (picked.length >= 2) break;
      if (!picked.includes(p)) picked.push(p);
    }
    return picked.slice(0, 2);
  } catch {
    return [];
  }
}

export default async function Realisations() {
  const projects = await getProjects();

  return (
    <Sheet num="02" label="Réalisations">
      <h2 className="mb-14 max-w-[16ch] text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
        Des projets livrés, pour de vrais clients.
      </h2>

      {projects.length > 0 && (
        <div className="grid gap-16 md:grid-cols-12 md:items-end md:gap-x-8">
          {projects.map((p, i) => {
            const href = p.slug ? `/portfolio/${p.slug}` : '/portfolio';
            const first = i === 0;
            return (
              <article key={p.id} className={first ? 'md:col-span-7' : 'md:col-span-5'}>
                <Link href={href} className="group block">
                  <div
                    className={`relative overflow-hidden rounded-ui border border-rule bg-paper-2 ${
                      first ? 'aspect-[4/3]' : 'aspect-[4/3] md:aspect-[4/5]'
                    }`}
                  >
                    <Image
                      src={p.image_url}
                      alt={p.title}
                      fill
                      sizes={first ? '(max-width: 768px) 100vw, 700px' : '(max-width: 768px) 100vw, 480px'}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="label mt-5">Projet 0{i + 1} · {p.category}</p>
                  <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-accent md:text-3xl">
                    {p.title}
                  </h3>
                  {p.result && (
                    <p className="mt-3 line-clamp-2 max-w-[46ch] text-ink-2">{p.result}</p>
                  )}
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-accent">
                    Voir l’étude de cas
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </article>
            );
          })}
        </div>
      )}

      <div className="mt-16 border-t border-rule pt-8">
        <Link href="/portfolio" className="link-u">Toutes les réalisations →</Link>
      </div>
    </Sheet>
  );
}
