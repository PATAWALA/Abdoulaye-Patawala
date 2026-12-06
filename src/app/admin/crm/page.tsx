'use client';

import React, { useEffect, useState } from 'react';
import { createClientComponent } from '@/lib/supabase/client';
import { Badge, Loading, PageHead, btnOutline } from '@/components/admin/ui';

interface Prospect {
  id: number;
  name: string;
  company: string;
  sector: string;
  email: string;
  phone: string;
  status: string;
  pitch: string;
  created_at: string;
}

const statuses = [
  { value: 'A traiter', label: 'À traiter' },
  { value: 'Pitch généré', label: 'Pitch prêt' },
  { value: 'Relancé', label: 'Relancé' },
];

export default function AdminCRMPage() {
  const supabase = createClientComponent();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = supabase as any;
  const [prospects, setProspects] = useState<Prospect[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('Pitch généré');

  const fetchProspects = async () => {
    const { data } = await db.from('prospects').select('*').order('created_at', { ascending: false });
    if (data) setProspects(data);
    setLoading(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchProspects(); }, []);

  const handleValidate = async (p: Prospect) => {
    if (!confirm(`Marquer ${p.name} comme relancé ?`)) return;
    await db.from('prospects').update({ status: 'Relancé', updated_at: new Date().toISOString() }).eq('id', p.id);
    fetchProspects();
  };

  if (loading) return <Loading />;

  const count = (v: string) => prospects.filter((p) => p.status === v).length;
  const list = prospects.filter((p) => p.status === activeFilter);

  return (
    <div className="motion-safe:animate-slide-up">
      <PageHead label="03 · Prospection" title="Prospection" />

      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Filtrer les prospects">
        {statuses.map((s) => (
          <button
            key={s.value}
            type="button"
            role="tab"
            aria-selected={activeFilter === s.value}
            onClick={() => setActiveFilter(s.value)}
            className={`rounded-ui border px-4 py-2 text-sm font-semibold transition-colors ${
              activeFilter === s.value ? 'border-ink bg-ink text-paper' : 'border-ink bg-paper text-ink hover:bg-paper-2'
            }`}
          >
            {s.label} <span className="opacity-60">{count(s.value)}</span>
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="border-t border-ink py-12 text-ink-2">Aucun prospect ici.</p>
      ) : (
        <ul className="border-t border-ink">
          {list.map((p) => (
            <li key={p.id} className="border-b border-rule py-6">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-lg font-semibold">{p.name}</h2>
                {p.sector && <Badge>{p.sector}</Badge>}
              </div>
              {p.company && <p className="mt-1 text-ink-2">{p.company}</p>}
              {p.email && <p className="mt-0.5 break-all text-sm text-ink-2">{p.email}</p>}

              {p.pitch && (
                <p className="mt-4 max-w-[70ch] whitespace-pre-wrap border-l-2 border-accent bg-paper-2 p-4 text-sm leading-relaxed">
                  {p.pitch}
                </p>
              )}

              {p.status === 'Pitch généré' && (
                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${p.email}?subject=Collaboration&body=${encodeURIComponent(p.pitch || '')}`}
                    className="btn-primary !px-4 !py-2.5 text-sm"
                  >
                    E-mail
                  </a>
                  <a
                    href={`https://wa.me/${p.phone?.replace(/\D/g, '')}?text=${encodeURIComponent(p.pitch || '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary !px-4 !py-2.5 text-sm"
                  >
                    WhatsApp
                  </a>
                  <button type="button" onClick={() => handleValidate(p)} className={btnOutline}>
                    Marquer relancé
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
