'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClientComponent } from '@/lib/supabase/client';
import { Badge, Loading, PageHead } from '@/components/admin/ui';

interface RecentMessage {
  id: number;
  name: string;
  message: string;
  status: string;
  created_at: string;
}

export default function AdminHomePage() {
  const supabase = createClientComponent();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ projects: 0, pending: 0, prospects: 0 });
  const [recent, setRecent] = useState<RecentMessage[]>([]);

  useEffect(() => {
    (async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const db = supabase as any;
      const [projects, pending, prospects, messages] = await Promise.all([
        db.from('projects').select('id', { count: 'exact', head: true }).eq('published', true),
        db.from('contacts').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
        db.from('prospects').select('id', { count: 'exact', head: true }).eq('status', 'Pitch généré'),
        db.from('contacts').select('id, name, message, status, created_at').order('created_at', { ascending: false }).limit(5),
      ]);
      setStats({ projects: projects.count ?? 0, pending: pending.count ?? 0, prospects: prospects.count ?? 0 });
      setRecent(messages.data ?? []);
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) return <Loading />;

  const cards = [
    { label: 'Messages à lire', value: stats.pending, href: '/admin/contacts' },
    { label: 'Projets publiés', value: stats.projects, href: '/admin/projets' },
    { label: 'Pitchs prêts', value: stats.prospects, href: '/admin/crm' },
  ];

  return (
    <div className="motion-safe:animate-slide-up">
      <PageHead label="00 · Vue d’ensemble" title="Bonjour Abdoulaye." />

      <dl className="grid border-t border-ink sm:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="group border-b border-rule py-6 transition-colors hover:bg-paper-2 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0"
          >
            <dt className="label">{c.label}</dt>
            <dd className="mt-3 flex items-baseline justify-between text-5xl font-semibold tracking-tight">
              {c.value}
              <span aria-hidden="true" className="text-xl text-accent transition-transform group-hover:translate-x-1">→</span>
            </dd>
          </Link>
        ))}
      </dl>

      <section className="mt-14" aria-label="Derniers messages">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="label">Derniers messages</h2>
          <Link href="/admin/contacts" className="link-u text-sm">Tout voir →</Link>
        </div>
        {recent.length === 0 ? (
          <p className="border-t border-ink py-8 text-ink-2">Aucun message pour le moment.</p>
        ) : (
          <ul className="border-t border-ink">
            {recent.map((m) => (
              <li key={m.id} className="border-b border-rule py-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-semibold">{m.name}</span>
                  {m.status === 'pending' && <Badge tone="accent">Nouveau</Badge>}
                  <span className="label ml-auto">
                    {new Date(m.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 max-w-[70ch] text-ink-2">{m.message}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
