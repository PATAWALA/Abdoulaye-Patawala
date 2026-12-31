'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { offres } from '@/content/offres';
import { services } from '@/content/serviceList';

const wa = (text: string) => `https://wa.me/22962278090?text=${encodeURIComponent(text)}`;
const field =
  'w-full rounded-ui border border-ink bg-paper px-4 py-3.5 text-ink placeholder:text-ink-2/70 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent';
const TOTAL = 3;

/** L'accueil : choisir, remplir, puis envoyer sur WhatsApp. Rien n'est enregistré sur le site. */
export default function Assistant() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ subject: '', need: '', name: '', city: '' });
  const title = useRef<HTMLSpanElement>(null);
  const moved = useRef(false);

  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));
  const go = (next: number) => {
    moved.current = true;
    setStep(next);
  };
  const choose = (subject: string) => {
    set({ subject });
    go(1);
  };
  const next = (event: React.FormEvent) => {
    event.preventDefault();
    go(step + 1);
  };

  // Arrivée depuis une page service (/?service=agents-ia) : le choix est déjà fait.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('service');
    const found = services.find((s) => s.slug === slug);
    if (!found) return;
    const t = setTimeout(() => {
      set({ subject: found.name });
      setStep(1);
    }, 0);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (moved.current) title.current?.focus();
  }, [step]);

  const message = [
    `Bonjour Abdoulaye, je m’appelle ${form.name.trim()} (${form.city.trim()}).`,
    `Sujet : ${form.subject}`,
    `Mon besoin : ${form.need.trim()}`,
  ].join('\n');

  const titles = ['De quoi avez-vous besoin ?', 'Racontez-moi en quelques mots.', 'Qui êtes-vous ?', 'Votre message est prêt.'];

  return (
    <div className="min-w-0">
      <h1 className="text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
        <span className="label mb-4 block text-accent">Développeur web à Cotonou, Bénin</span>
        <span ref={title} tabIndex={-1} className="outline-none">{titles[step]}</span>
      </h1>

      {step > 0 && (
        <div role="progressbar" aria-label="Progression" aria-valuemin={0} aria-valuemax={TOTAL} aria-valuenow={step} className="mt-5 h-1 bg-rule">
          <div className="h-full bg-accent transition-all duration-500" style={{ width: `${(step / TOTAL) * 100}%` }} />
        </div>
      )}

      <div key={step} className="mt-6 motion-safe:animate-slide-up">
        {step === 0 && (
          <>
            <ul className="border-t border-ink">
              {services.map((s, i) => (
                <li key={s.slug} className="flex items-stretch border-b border-rule">
                  <button type="button" onClick={() => choose(s.name)} className="group flex min-w-0 flex-1 cursor-pointer items-center gap-3 py-3 text-left hover:text-accent sm:gap-4">
                    <span className="label text-accent">0{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-2xl font-semibold tracking-tight">{s.name}</span>
                      <span className="block text-sm text-ink-2">{s.summary}</span>
                    </span>
                    <span aria-hidden="true" className="text-2xl transition-transform group-hover:translate-x-1">→</span>
                  </button>
                  <Link href={`/services/${s.slug}`} aria-label={`En savoir plus : ${s.name}`} className="label ml-3 flex items-center border-l border-rule pl-3 hover:text-accent max-[360px]:hidden sm:ml-4 sm:pl-4">
                    Détails
                  </Link>
                </li>
              ))}
            </ul>

            <p className="label mb-3 mt-6">Ou une offre</p>
            <div className="flex flex-wrap gap-2">
              {offres.map((o) => (
                <button key={o.id} type="button" onClick={() => choose(`Pack ${o.name}`)} className="cursor-pointer rounded-ui border border-ink px-4 py-2.5 hover:border-accent hover:text-accent">
                  <span className="font-semibold">{o.name}</span> · {o.price}
                </button>
              ))}
              <Link href="/offres" className="link-u self-center">Comparer</Link>
            </div>
          </>
        )}

        {step === 1 && (
          <form onSubmit={next}>
            <p className="label mb-3">{form.subject}</p>
            <textarea aria-label="Votre besoin" required rows={4} value={form.need} onChange={(e) => set({ need: e.target.value })} placeholder="Ex : un site pour vendre mes produits à mes abonnés TikTok" className={field} />
            <button type="submit" className="btn-primary mt-4">Continuer <span className="arrow" aria-hidden="true">→</span></button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={next} className="space-y-3">
            <input aria-label="Votre nom" required autoComplete="name" value={form.name} onChange={(e) => set({ name: e.target.value })} placeholder="Votre nom" className={field} />
            <input aria-label="Votre ville ou pays" required value={form.city} onChange={(e) => set({ city: e.target.value })} placeholder="Votre ville ou pays" className={field} />
            <button type="submit" className="btn-primary">Voir mon message <span className="arrow" aria-hidden="true">→</span></button>
          </form>
        )}

        {step === 3 && (
          <>
            <p className="whitespace-pre-line rounded-ui border border-ink bg-paper-2 p-5 text-lg">{message}</p>
            <a href={wa(message)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5">
              Envoyer sur WhatsApp <span className="arrow" aria-hidden="true">→</span>
            </a>
          </>
        )}
      </div>

      {step > 0 && (
        <button type="button" onClick={() => go(step - 1)} className="mt-6 min-h-11 cursor-pointer text-ink-2 hover:text-accent">← Retour</button>
      )}
    </div>
  );
}
