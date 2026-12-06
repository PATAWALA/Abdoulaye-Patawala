'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClientComponent } from '@/lib/supabase/client';
import Logo from '@/components/atoms/Logo';

const links = [
  { href: '/admin', label: 'Vue d’ensemble' },
  { href: '/admin/projets', label: 'Projets' },
  { href: '/admin/contacts', label: 'Messages' },
  { href: '/admin/crm', label: 'Prospection' },
];

const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClientComponent();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  // Menu mobile ouvert : la page ne défile plus, Échap ferme
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
  };

  const isActive = (href: string) => (href === '/admin' ? pathname === '/admin' : pathname.startsWith(href));

  const nav = (
    <>
      <nav aria-label="Administration" className="flex-1 border-t border-ink">
        {links.map((l, i) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={isActive(l.href) ? 'page' : undefined}
            className={`flex items-baseline gap-4 border-b border-rule px-1 py-4 text-lg font-semibold tracking-tight transition-colors hover:text-accent ${
              isActive(l.href) ? 'text-accent' : 'text-ink'
            }`}
          >
            <span className="label text-accent">0{i + 1}</span>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="pt-6">
        <Link href="/" className="link-u text-sm">← Voir le site</Link>
        <button type="button" onClick={handleSignOut} className="mt-4 block text-sm font-semibold text-accent hover:underline">
          Déconnexion
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop : colonne fixe */}
      <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col border-r border-ink bg-paper px-5 py-6 lg:flex">
        <Link href="/admin" aria-label="Administration" className="mb-8 block">
          <Logo height={44} />
          <span className="label mt-2 block">Administration</span>
        </Link>
        {nav}
      </aside>

      {/* Mobile : barre du haut + menu plein écran */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-ink bg-paper px-4 lg:hidden">
        <Link href="/admin" aria-label="Administration" className="flex items-center gap-3">
          <Logo height={36} />
          <span className="label">Admin</span>
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="admin-menu"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] rounded-ui border border-ink"
        >
          <span className={`h-[2px] w-5 bg-ink transition-transform duration-200 ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
          <span className={`h-[2px] w-5 bg-ink transition-transform duration-200 ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
        </button>
      </header>
      {open && (
        <div id="admin-menu" className="fixed inset-x-0 bottom-0 top-14 z-30 flex flex-col overflow-y-auto bg-paper px-4 pb-8 pt-4 lg:hidden">
          {nav}
        </div>
      )}
    </>
  );
};

export default Sidebar;
