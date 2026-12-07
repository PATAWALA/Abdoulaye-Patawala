'use client';

import React, { useEffect, useState } from 'react';
import { createClientComponent } from '@/lib/supabase/client';
import { Badge, Loading, PageHead, btnDanger, btnOutline } from '@/components/admin/ui';

interface Contact {
  id: number;
  name: string;
  email: string;
  message: string;
  message_type: string | null;
  rating: number | null;
  status: string;
  created_at: string;
}

const filters = [
  { value: 'pending', label: 'Nouveaux' },
  { value: 'archived', label: 'Archivés' },
  { value: 'all', label: 'Tous' },
];

/** Un e-mail → mailto ; un numéro → WhatsApp. */
function replyHref(c: Contact) {
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email);
  if (isEmail) return `mailto:${c.email}?subject=${encodeURIComponent('Votre projet')}`;
  const digits = c.email.replace(/\D/g, '');
  return digits.length >= 8 ? `https://wa.me/${digits}` : null;
}

export default function AdminContactsPage() {
  const supabase = createClientComponent();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = supabase as any;
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');
  const [busyId, setBusyId] = useState<number | null>(null);

  const fetchData = async () => {
    const { data } = await db.from('contacts').select('*').order('created_at', { ascending: false });
    if (data) setContacts(data);
    setLoading(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchData(); }, []);

  const handleArchive = async (c: Contact) => {
    setBusyId(c.id);
    await db.from('contacts').update({ status: 'archived' }).eq('id', c.id);
    setBusyId(null);
    fetchData();
  };

  const handleDelete = async (c: Contact) => {
    if (!confirm(`Supprimer définitivement le message de ${c.name} ? Cette action est irréversible.`)) return;
    setBusyId(c.id);
    await db.from('contacts').delete().eq('id', c.id);
    setBusyId(null);
    fetchData();
  };

  if (loading) return <Loading />;

  const count = (v: string) => (v === 'all' ? contacts.length : contacts.filter((c) => c.status === v).length);
  const list = filter === 'all' ? contacts : contacts.filter((c) => c.status === filter);

  return (
    <div className="motion-safe:animate-slide-up">
      <PageHead label="02 · Messages" title="Messages reçus" />

      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Filtrer les messages">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            role="tab"
            aria-selected={filter === f.value}
            onClick={() => setFilter(f.value)}
            className={`rounded-ui border px-4 py-2 text-sm font-semibold transition-colors ${
              filter === f.value ? 'border-ink bg-ink text-paper' : 'border-ink bg-paper text-ink hover:bg-paper-2'
            }`}
          >
            {f.label} <span className="opacity-60">{count(f.value)}</span>
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="border-t border-ink py-12 text-ink-2">Aucun message ici.</p>
      ) : (
        <ul className="border-t border-ink">
          {list.map((c) => {
            const href = replyHref(c);
            const isWhatsApp = href?.startsWith('https://wa.me');
            return (
              <li key={c.id} className={`border-b border-rule py-6 ${c.status === 'archived' ? 'opacity-60' : ''}`}>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-lg font-semibold">{c.name}</h2>
                  {c.status === 'pending' && <Badge tone="accent">Nouveau</Badge>}
                  {c.status === 'archived' && <Badge>Archivé</Badge>}
                  {c.message_type && c.message_type !== 'Projet' && <Badge>{c.message_type}</Badge>}
                  {c.rating ? <Badge>{c.rating}/5</Badge> : null}
                  <span className="label sm:ml-auto">
                    {new Date(c.created_at).toLocaleDateString('fr-FR', {
                      day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
                    })}
                  </span>
                </div>
                <p className="mt-1 break-all text-sm text-ink-2">{c.email}</p>
                <p className="mt-4 max-w-[70ch] whitespace-pre-wrap">{c.message}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {href && (
                    <a
                      href={href}
                      {...(isWhatsApp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="btn-primary !px-4 !py-2.5 text-sm"
                    >
                      {isWhatsApp ? 'Répondre sur WhatsApp' : 'Répondre par e-mail'}
                    </a>
                  )}
                  {c.status !== 'archived' && (
                    <button type="button" disabled={busyId === c.id} onClick={() => handleArchive(c)} className={btnOutline}>
                      Archiver
                    </button>
                  )}
                  <button type="button" disabled={busyId === c.id} onClick={() => handleDelete(c)} className={btnDanger}>
                    Supprimer
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
