'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClientComponent } from '@/lib/supabase/client';
import { refreshSite } from '@/lib/admin-refresh';
import { Badge, Loading, PageHead, btnDanger, btnOutline } from '@/components/admin/ui';

interface Project {
  id: number;
  slug: string | null;
  title: string;
  category: string;
  created_at: string;
  published: boolean;
  featured: boolean;
  position: number;
}

export default function AdminProjetsPage() {
  const supabase = createClientComponent();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = supabase as any;
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const fetchProjects = async () => {
    const { data } = await db
      .from('projects')
      .select('id, slug, title, category, created_at, published, featured, position')
      .order('position', { ascending: true })
      .order('created_at', { ascending: false });
    if (data) setProjects(data);
    setLoading(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchProjects(); }, []);

  const done = async () => {
    await refreshSite();
    await fetchProjects();
    setBusy(false);
  };

  // Réécrit les positions 1..n dans le nouvel ordre (seulement celles qui changent).
  const move = async (index: number, dir: -1 | 1) => {
    const j = index + dir;
    if (j < 0 || j >= projects.length || busy) return;
    setBusy(true);
    const next = [...projects];
    [next[index], next[j]] = [next[j], next[index]];
    await Promise.all(
      next.map((p, i) => (p.position === i + 1 ? null : db.from('projects').update({ position: i + 1 }).eq('id', p.id)))
    );
    await done();
  };

  const toggle = async (p: Project, field: 'published' | 'featured') => {
    if (busy) return;
    setBusy(true);
    await db.from('projects').update({ [field]: !p[field] }).eq('id', p.id);
    await done();
  };

  const handleDelete = async (p: Project) => {
    if (!confirm(`Supprimer « ${p.title} » ? Cette action est définitive.`)) return;
    setBusy(true);
    await db.from('projects').delete().eq('id', p.id);
    await done();
  };

  if (loading) return <Loading />;

  const featuredCount = projects.filter((p) => p.published && p.featured).length;

  return (
    <div className="motion-safe:animate-slide-up">
      <PageHead
        label="01 · Projets"
        title="Projets"
        action={
          <Link href="/admin/projets/nouveau" className="btn-primary">
            Nouveau projet <span className="arrow" aria-hidden="true">→</span>
          </Link>
        }
      />

      <p className="mb-6 max-w-[62ch] text-ink-2">
        L’ordre de cette liste est celui du site. Utilisez les flèches pour classer vos projets. Sur l’accueil, ce sont les deux premiers
        projets <strong className="text-ink">publiés et à la une</strong> qui sont montrés
        {featuredCount > 2 && <> (vous en avez {featuredCount} à la une : seuls les deux premiers apparaissent)</>}.
      </p>

      {projects.length === 0 ? (
        <p className="border-t border-ink py-12 text-ink-2">Aucun projet pour le moment.</p>
      ) : (
        <ol className="border-t border-ink">
          {projects.map((p, i) => (
            <li key={p.id} className={`border-b border-rule py-5 ${p.published ? '' : 'bg-paper-2/60'}`}>
              <div className="flex gap-4">
                {/* Rang + flèches */}
                <div className="flex shrink-0 flex-col items-center gap-1">
                  <button
                    type="button"
                    onClick={() => move(i, -1)}
                    disabled={i === 0 || busy}
                    aria-label={`Monter « ${p.title} »`}
                    className={`${btnOutline} !h-9 !w-9 !p-0`}
                  >
                    ↑
                  </button>
                  <span className="label py-0.5 text-accent">0{i + 1}</span>
                  <button
                    type="button"
                    onClick={() => move(i, 1)}
                    disabled={i === projects.length - 1 || busy}
                    aria-label={`Descendre « ${p.title} »`}
                    className={`${btnOutline} !h-9 !w-9 !p-0`}
                  >
                    ↓
                  </button>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold leading-snug">{p.title}</h2>
                    {!p.published && <Badge>Brouillon</Badge>}
                    {p.published && p.featured && <Badge tone="accent">À la une</Badge>}
                  </div>
                  <p className="mt-1 text-sm text-ink-2">
                    {p.category} · {new Date(p.created_at).toLocaleDateString('fr-FR')}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button type="button" onClick={() => toggle(p, 'published')} disabled={busy} className={btnOutline}>
                      {p.published ? 'Passer en brouillon' : 'Publier'}
                    </button>
                    <button type="button" onClick={() => toggle(p, 'featured')} disabled={busy} className={btnOutline}>
                      {p.featured ? 'Retirer de l’accueil' : 'Mettre à la une'}
                    </button>
                    <Link href={`/admin/projets/${p.id}`} className={btnOutline}>
                      Modifier
                    </Link>
                    {p.published && p.slug && (
                      <Link href={`/portfolio/${p.slug}`} target="_blank" className={btnOutline}>
                        Voir sur le site ↗
                      </Link>
                    )}
                    <button type="button" onClick={() => handleDelete(p)} disabled={busy} className={btnDanger}>
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
