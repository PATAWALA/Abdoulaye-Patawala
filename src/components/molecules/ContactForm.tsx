'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const field =
  'w-full border border-ink bg-paper px-4 py-3.5 text-ink placeholder:text-ink-2/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent';

const ContactForm: React.FC = () => {
  const router = useRouter();
  const [data, setData] = useState({ name: '', email: '', message: '', website: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');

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
      router.push('/merci');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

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
