'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/atoms/Logo';
import { services } from '@/content/serviceList';

const navLinks = [
  { href: '/services', label: 'Services', match: '/services', children: true },
  { href: '/portfolio', label: 'Réalisations', match: '/portfolio' },
  { href: '/offres', label: 'Offres', match: '/offres' },
  { href: '/#methode', label: 'Méthode', match: '' },
];

const whatsapp =
  'https://wa.me/22962278090?text=Bonjour%20Abdoulaye%2C%20je%20souhaite%20discuter%20de%20mon%20projet.';

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const isActive = (match: string) => match !== '' && pathname.startsWith(match);

  // Compacte l'en-tête dès qu'on défile
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Ferme le menu au changement de page
  useEffect(() => setOpen(false), [pathname]);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Menu ouvert : Échap ferme, Tab reste dans le menu, la page ne défile plus
  useEffect(() => {
    if (!open) return;
    const focusables = () =>
      Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>('a[href], button') ?? []
      ).concat(toggleRef.current ? [toggleRef.current] : []);

    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return close();
      if (e.key !== 'Tab') return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, close]);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/95 backdrop-blur-sm">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Aller au contenu
      </a>

      <nav
        aria-label="Navigation principale"
        className={`mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-4 transition-[height] duration-300 md:px-8 ${
          scrolled ? 'lg:h-16' : 'lg:h-[76px]'
        }`}
      >
        <Link href="/" className="flex items-center gap-3 text-lg font-bold tracking-tight md:text-xl" aria-label="Abdoulaye Patawala — accueil">
          <Logo size={30} />
          <span>Abdoulaye Patawala</span>
        </Link>

        {/* Desktop */}
        <ul className="hidden items-center gap-9 text-[0.95rem] lg:flex">
          {navLinks.map((l) => (
            <li key={l.href} className="group relative">
              <Link
                href={l.href}
                aria-current={isActive(l.match) ? 'page' : undefined}
                className={`relative inline-block py-2 transition-colors hover:text-accent group-focus-within:text-accent ${
                  isActive(l.match) ? 'text-ink' : 'text-ink-2'
                }`}
              >
                {l.label}
                {isActive(l.match) && (
                  <span aria-hidden="true" className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-accent" />
                )}
              </Link>

              {l.children && (
                <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="border border-ink bg-paper py-2">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="block px-5 py-3 text-ink transition-colors hover:bg-paper-2 hover:text-accent"
                        >
                          <span className="block font-semibold">{s.name}</span>
                          <span className="label mt-0.5 block text-[0.7rem]">{s.tags}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn-primary hidden sm:inline-flex">
            Parler de mon projet <span className="arrow" aria-hidden="true">→</span>
          </Link>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] border border-ink lg:hidden"
          >
            <span className={`h-[2px] w-5 bg-ink transition-transform duration-200 ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
            <span className={`h-[2px] w-5 bg-ink transition-transform duration-200 ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile */}
      {open && (
        <div
          ref={menuRef}
          id="menu-mobile"
          className="fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto bg-paper px-4 pb-8 pt-4 motion-safe:animate-fade-in lg:hidden"
        >
          <ul className="border-t border-ink">
            {navLinks.map((l, i) => (
              <li key={l.href} className="border-b border-rule">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(l.match) ? 'page' : undefined}
                  className={`flex items-baseline gap-4 py-4 text-[1.75rem] font-semibold tracking-tight ${
                    isActive(l.match) ? 'text-accent' : ''
                  }`}
                >
                  <span className="label text-accent">0{i + 1}</span>
                  {l.label}
                </Link>
                {l.children && (
                  <ul className="mb-4 ml-[3.1rem] border-l border-rule">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          onClick={() => setOpen(false)}
                          className="block py-2.5 pl-4 text-ink-2 active:text-accent"
                        >
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-8">
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary w-full justify-center py-4 text-base">
              Parler de mon projet <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <div className="mt-5 flex items-center justify-between">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link-u">WhatsApp</a>
              <span className="label">Cotonou, Bénin</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
