'use client';
import React, { useEffect, useRef, useState } from 'react';

const field =
  'w-full rounded-ui border border-ink bg-paper px-4 py-3.5 text-ink placeholder:text-ink-2/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent';

type Kind = 'projet' | 'formation' | 'avis';

const kinds: { value: Kind; label: string }[] = [
  { value: 'projet', label: 'Parler d’un projet' },
  { value: 'formation', label: 'Me former' },
  { value: 'avis', label: 'Laisser un avis' },
];

const topics = ['Créer un site', 'Automatiser mes tâches', 'Utiliser des agents IA', 'Autre'];
const levels = ['Débutant', 'Déjà à l’aise'];
const groups = ['Seul(e)', 'En équipe'];

const messageCopy: Record<Kind, { label: string; hint?: string }> = {
  projet: { label: 'Votre projet en quelques mots' },
  formation: { label: 'Ce que vous aimeriez apprendre' },
  avis: {
    label: 'Votre retour',
    hint: 'Vous avez déjà travaillé avec moi ? Racontez-moi comment ça s’est passé : ce qui vous a plu, ce que je peux améliorer. Vous pouvez aussi me donner une note. Votre retour reste privé : il n’est jamais publié sur le site.',
  },
};

const empty = {
  kind: 'projet' as Kind, name: '', email: '', message: '', website: '',
  topic: topics[0], level: levels[0], group: groups[0], project: '', rating: 0,
};

const ContactForm: React.FC = () => {
  const doneRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState(empty);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'sent'>('idle');

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setData((d) => ({ ...d, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('send failed');
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  // Une fois envoyé : on amène la confirmation à l'écran (utile sur mobile)
  useEffect(() => {
    if (status !== 'sent') return;
    doneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    doneRef.current?.focus({ preventScroll: true });
  }, [status]);

  if (status === 'sent') {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-ui border border-success bg-success-bg p-8 outline-none motion-safe:animate-slide-up md:p-10">
        <span aria-hidden="true" className="flex size-12 items-center justify-center bg-success text-2xl text-white">✓</span>
        <p className="label mt-8 !text-success">Message envoyé</p>
        <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">Merci, j’ai bien reçu votre message.</h2>
        <p className="mt-4 max-w-[40ch] text-ink-2">Je vous réponds personnellement sous 24 h.</p>
        {data.kind !== 'avis' && (
          <div className="mt-8 border-t border-success/30 pt-6">
            <p className="font-semibold">Besoin d’une réponse plus rapide ?</p>
            <a
              href={`https://wa.me/22962278090?text=${encodeURIComponent(
                data.kind === 'formation'
                  ? 'Bonjour Abdoulaye, je viens de vous envoyer une demande de formation depuis votre site.'
                  : 'Bonjour Abdoulaye, je viens de vous envoyer un message depuis votre site à propos de mon projet.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-4"
            >
              Écrire sur WhatsApp <span className="arrow" aria-hidden="true">→</span>
            </a>
          </div>
        )}
        <button
          type="button"
          onClick={() => { setData(empty); setStatus('idle'); }}
          className="link-u mt-8"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6 border-t border-ink pt-8">
      {/* Champ piège anti-robots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={data.website} onChange={onChange} />
      </div>

      <fieldset>
        <legend className="label mb-3">Je veux</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {kinds.map((k) => (
            <label
              key={k.value}
              className={`flex cursor-pointer items-center justify-center rounded-ui border px-3 py-3 text-center text-sm font-semibold transition-colors ${
                data.kind === k.value ? 'border-accent bg-accent text-white' : 'border-ink hover:border-accent'
              } has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent has-[:focus-visible]:ring-offset-2`}
            >
              <input
                type="radio"
                name="kind"
                value={k.value}
                checked={data.kind === k.value}
                onChange={() => setData((d) => ({ ...d, kind: k.value }))}
                className="sr-only"
              />
              {k.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="name" className="label mb-2 block">Votre nom</label>
        <input id="name" name="name" type="text" required autoComplete="name" value={data.name} onChange={onChange} className={field} />
      </div>

      <div>
        <label htmlFor="email" className="label mb-2 block">E-mail ou numéro WhatsApp</label>
        <input id="email" name="email" type="text" required autoComplete="email" value={data.email} onChange={onChange} className={field} />
      </div>

      {data.kind === 'formation' && (
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <label htmlFor="topic" className="label mb-2 block">Sujet</label>
            <select id="topic" name="topic" value={data.topic} onChange={onChange} className={field}>
              {topics.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="level" className="label mb-2 block">Niveau</label>
            <select id="level" name="level" value={data.level} onChange={onChange} className={field}>
              {levels.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="group" className="label mb-2 block">Pour</label>
            <select id="group" name="group" value={data.group} onChange={onChange} className={field}>
              {groups.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
      )}

      {data.kind === 'avis' && (
        <>
          <div>
            <label htmlFor="project" className="label mb-2 block">Votre entreprise ou le projet concerné</label>
            <input id="project" name="project" type="text" value={data.project} onChange={onChange} className={field} />
          </div>
          <fieldset>
            <legend className="label mb-2">Votre note (facultatif)</legend>
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <label
                  key={n}
                  className={`flex size-12 cursor-pointer items-center justify-center rounded-ui border font-semibold transition-colors ${
                    data.rating === n ? 'border-accent bg-accent text-white' : 'border-ink hover:border-accent'
                  } has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent has-[:focus-visible]:ring-offset-2`}
                >
                  <input
                    type="radio"
                    name="rating"
                    value={n}
                    checked={data.rating === n}
                    onChange={() => setData((d) => ({ ...d, rating: n }))}
                    className="sr-only"
                  />
                  {n}
                </label>
              ))}
              <span className="self-center text-sm text-ink-2">sur 5</span>
            </div>
          </fieldset>
        </>
      )}

      <div>
        <label htmlFor="message" className="label mb-2 block">{messageCopy[data.kind].label}</label>
        {messageCopy[data.kind].hint && (
          <p className="mb-3 max-w-[56ch] text-sm text-ink-2">{messageCopy[data.kind].hint}</p>
        )}
        <textarea id="message" name="message" rows={5} required value={data.message} onChange={onChange} className={`${field} resize-none`} />
      </div>

      {status === 'error' && (
        <p role="alert" className="border-l-2 border-accent pl-4 text-sm text-accent">
          L’envoi a échoué. Vérifiez votre connexion et réessayez, ou écrivez-moi sur WhatsApp.
        </p>
      )}

      <button type="submit" disabled={status === 'loading'} className="btn-primary w-full justify-center py-4 disabled:opacity-60">
        {status === 'loading' ? 'Envoi en cours…' : <>Envoyer <span className="arrow" aria-hidden="true">→</span></>}
      </button>
    </form>
  );
};

export default ContactForm;
