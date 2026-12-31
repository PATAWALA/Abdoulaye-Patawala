'use client';

import { useState } from 'react';
import Link from 'next/link';
import { offres } from '@/content/offres';
import { services } from '@/content/serviceList';

const wa = (text: string) => `https://wa.me/22962278090?text=${encodeURIComponent(text)}`;

/** Choisir un service ou une offre, puis continuer sur WhatsApp. */
export default function ContactChooser() {
  const [open, setOpen] = useState('');
  const [need, setNeed] = useState('');

  return (
    <>
      <h2 className="label mb-3">Un service</h2>
      <ul className="border-t border-ink">
        {services.map((s, i) => {
          const active = open === s.slug;
          return (
            <li key={s.slug} className="border-b border-rule">
              <button
                type="button"
                aria-expanded={active}
                aria-controls={`panel-${s.slug}`}
                onClick={() => {
                  setOpen(active ? '' : s.slug);
                  setNeed('');
                }}
                className="flex w-full cursor-pointer items-center gap-4 py-4 text-left hover:text-accent"
              >
                <span className="label text-accent">0{i + 1}</span>
                <span className="flex-1 text-2xl font-semibold tracking-tight">{s.name}</span>
                <span aria-hidden="true" className={`text-2xl transition-transform ${active ? 'rotate-45' : ''}`}>+</span>
              </button>
              <div id={`panel-${s.slug}`} hidden={!active} className="pb-6">
                <p className="mb-4 max-w-[48ch] text-ink-2">{s.summary}</p>
                <textarea
                  aria-label="Votre besoin en une phrase (facultatif)"
                  rows={2}
                  value={active ? need : ''}
                  onChange={(e) => setNeed(e.target.value)}
                  placeholder="Votre besoin en une phrase (facultatif)"
                  className="mb-4 w-full rounded-ui border border-ink bg-paper px-4 py-3 text-ink placeholder:text-ink-2/70 focus:border-accent focus:outline-none"
                />
                <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                  <a
                    href={wa(`Bonjour Abdoulaye, je vous écris au sujet de : ${s.name}.${need.trim() ? `\nMon besoin : ${need.trim()}` : ''}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Continuer sur WhatsApp <span className="arrow" aria-hidden="true">→</span>
                  </a>
                  <Link href={`/services/${s.slug}`} className="link-u">En savoir plus</Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <h2 className="label mb-3 mt-10">Une offre</h2>
      <ul className="grid gap-3 sm:grid-cols-3">
        {offres.map((o) => (
          <li key={o.id}>
            <a
              href={o.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full flex-col rounded-ui border border-ink p-4 transition-colors hover:border-accent hover:text-accent"
            >
              <span className="font-semibold">{o.name}</span>
              <span className="mt-1 text-2xl font-semibold tracking-tight">{o.price}</span>
              <span className="label mt-3">WhatsApp →</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink-2">
        Démarrage : nom de domaine à 12 €/an. <Link href="/offres" className="link-u">Comparer les offres</Link>
        {' · '}
        <Link href="/commencer" className="link-u">M’aider à choisir</Link>
      </p>
    </>
  );
}
