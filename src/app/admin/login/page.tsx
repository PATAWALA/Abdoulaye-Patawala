'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClientComponent } from '@/lib/supabase/client';
import Logo from '@/components/atoms/Logo';
import { field } from '@/components/admin/ui';

const supabase = createClientComponent();

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error: err } = await supabase.auth.signInWithPassword({ email, password });

    if (err) {
      console.error('Erreur connexion:', err.message);
      setError('Identifiants incorrects.');
      setLoading(false);
    } else {
      router.push('/admin');
    }
  };

  return (
    <div className="flex min-h-screen items-center bg-paper px-4">
      <div className="mx-auto w-full max-w-sm motion-safe:animate-slide-up">
        <div className="mb-10 flex items-center gap-3">
          <Logo size={32} />
          <p className="text-xl font-bold tracking-tight">Administration</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 border-t border-ink pt-8">
          <div>
            <label htmlFor="email" className="label mb-2 block">E-mail</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className={field}
            />
          </div>

          <div>
            <label htmlFor="password" className="label mb-2 block">Mot de passe</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className={field}
            />
          </div>

          {error && (
            <p role="alert" className="border-l-2 border-accent pl-4 text-sm text-accent">{error}</p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-4 disabled:opacity-60">
            {loading ? 'Connexion…' : <>Se connecter <span className="arrow" aria-hidden="true">→</span></>}
          </button>
        </form>
      </div>
    </div>
  );
}
