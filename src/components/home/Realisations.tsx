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

// Accueil : les deux premiers projets publiés « à la une », dans l'ordre choisi dans l'admin.
// S'il en manque, on complète avec les suivants de la liste.
async function getProjects(): Promise<Project[]> {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const { data } = await supabase
      .from('projects')
      .select('id, slug, title, category, image_url, result, featured')
      .eq('published', true)
      .order('position', { ascending: true })
      .order('created_at', { ascending: false })
      .limit(20);
    const all = ((data as (Project & { featured: boolean })[]) ?? []);
    const picked = all.filter((p) => p.featured).slice(0, 2);
    for (const p of all) {
      if (picked.length >= 2) break;
      if (!picked.includes(p)) picked.push(p);
    }
    return picked;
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
        // Ordinateur (≥ 1024 px) : les projets s'empilent, le suivant recouvre le précédent (CSS seul, sticky).
        // Tablette et mobile : disposition inchangée.
        <div className="grid gap-14 sm:grid-cols-12 sm:items-end sm:gap-x-6 md:gap-x-8 max-sm:gap-6 max-sm:pb-[14vh] lg:flex lg:flex-col lg:gap-6 lg:pb-[18vh]">
          {projects.map((p, i) => {
            const href = p.slug ? `/portfolio/${p.slug}` : '/portfolio';
            const first = i === 0;
            return (
              <article
                key={p.id}
                className={`${first ? 'sm:col-span-7' : 'sm:col-span-5'} max-sm:top-20 max-sm:rounded-t-ui max-sm:border-t max-sm:border-rule max-sm:bg-paper max-sm:pt-6 max-sm:[@media(min-height:640px)]:sticky motion-reduce:!static lg:sticky lg:top-24 lg:h-[max(30rem,calc(100svh-10.5rem))] lg:w-full lg:rounded-t-ui lg:border-t lg:border-rule lg:bg-paper lg:pt-8 lg:motion-reduce:static lg:motion-reduce:h-auto`}
              >
                <Link href={href} className="group block lg:grid lg:h-full lg:grid-cols-12 lg:content-start lg:items-center lg:gap-10">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-ui border border-rule bg-paper-2 lg:col-span-7">
                    <Image
                      src={p.image_url}
                      alt={p.title}
                      fill
                      sizes={first ? '(max-width: 639px) 100vw, (max-width: 1023px) 60vw, 700px' : '(max-width: 639px) 100vw, (max-width: 1023px) 42vw, 700px'}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="lg:col-span-5">
                    <p className="label mt-5 lg:mt-0">Projet 0{i + 1} · {p.category}</p>
                    <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-accent md:text-3xl">
                      {p.title}
                    </h3>
                    {p.result && (
                      <p className="mt-3 line-clamp-2 max-w-[46ch] text-ink-2 lg:line-clamp-none">{p.result}</p>
                    )}
                    <span className="mt-5 inline-flex items-center gap-2 font-semibold text-accent">
                      Voir l’étude de cas
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}

      <div className="mt-16">
        <Link href="/portfolio" className="link-u">Toutes les réalisations →</Link>
      </div>
    </Sheet>
  );
}
