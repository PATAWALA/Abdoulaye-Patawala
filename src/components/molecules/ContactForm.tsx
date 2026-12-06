'use client';
import React, { useEffect, useRef, useState } from 'react';

const field =
  'w-full rounded-ui border border-ink bg-paper px-4 py-3.5 text-ink placeholder:text-ink-2/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent';

const ContactForm: React.FC = () => {
  const doneRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState({ name: '', email: '', message: '', website: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'sent'>('idle');

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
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
        <button
          type="button"
          onClick={() => { setData({ name: '', email: '', message: '', website: '' }); setStatus('idle'); }}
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

      <div>
        <label htmlFor="name" className="label mb-2 block">Votre nom</label>
        <input id="name" name="name" type="text" required autoComplete="name" value={data.name} onChange={onChange} className={field} />
      </div>

      <div>
        <label htmlFor="email" className="label mb-2 block">E-mail ou numéro WhatsApp</label>
        <input id="email" name="email" type="text" required autoComplete="email" value={data.email} onChange={onChange} className={field} />
      </div>

      <div>
        <label htmlFor="message" className="label mb-2 block">Votre projet en quelques mots</label>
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
