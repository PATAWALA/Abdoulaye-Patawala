'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/atoms/Logo';
import { services } from '@/content/serviceList';
import { GUIDE_STEPS, GUIDE_STORAGE_KEY } from '@/lib/guide';

const navLinks = [
  { href: '/', label: 'Accueil', match: '/' },
  { href: '/services', label: 'Services', match: '/services', children: true },
  { href: '/portfolio', label: 'Réalisations', match: '/portfolio' },
  { href: '/offres', label: 'Tarifs', match: '/offres' },
];

const whatsapp =
  'https://wa.me/22962278090?text=Bonjour%20Abdoulaye%2C%20je%20souhaite%20discuter%20de%20mon%20projet.';

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  // Le bouton unique de la barre s'adapte : « Reprendre mon guide » si le visiteur l'a commencé dans cet onglet
  const [guideCount, setGuideCount] = useState(0);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const read = () => {
      try {
        const raw = window.sessionStorage.getItem(GUIDE_STORAGE_KEY);
        const saved = raw ? JSON.parse(raw) : [];
        setGuideCount(Array.isArray(saved) ? Math.min(saved.length, GUIDE_STEPS) : 0);
      } catch {
        setGuideCount(0);
      }
    };
    read();
    window.addEventListener('guide-progress', read);
    window.addEventListener('storage', read);
    return () => {
      window.removeEventListener('guide-progress', read);
      window.removeEventListener('storage', read);
    };
  }, [pathname]);

  const guideLabel =
    guideCount >= GUIDE_STEPS
      ? 'Voir ma recommandation'
      : guideCount > 0
        ? `Reprendre mon guide (${guideCount}/${GUIDE_STEPS})`
        : 'Par où commencer ?';

  const isActive = (match: string) =>
    match === '/' ? pathname === '/' : match !== '' && pathname.startsWith(match);

  // Compacte l'en-tête dès qu'on défile
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menu refermé : la liste des services aussi
  useEffect(() => { if (!open) setServicesOpen(false); }, [open]);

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
    <>
    <header className="sticky top-0 z-50 bg-paper">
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
        <Link href="/" className="flex items-center" aria-label="Abdoulaye Patawala — accueil">
          <Logo height={46} className="h-[40px] w-auto md:h-[46px]" />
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
                  <ul className="rounded-ui border border-ink bg-paper py-2">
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
          <Link
            href="/commencer"
            aria-current={pathname.startsWith('/commencer') ? 'page' : undefined}
            className="btn-primary hidden sm:inline-flex"
          >
            {guideLabel} <span className="arrow" aria-hidden="true">→</span>
          </Link>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 items-center gap-3 rounded-ui border border-ink bg-paper pl-4 pr-3.5 text-[0.95rem] font-semibold transition-colors active:bg-paper-2 lg:hidden"
          >
            <span>{open ? 'Fermer' : 'Menu'}</span>
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[2px] w-5 bg-ink transition-all duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-[5px] h-[2px] w-5 bg-ink transition-opacity duration-200 ${open ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`absolute left-0 h-[2px] w-5 bg-ink transition-all duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
            </span>
          </button>
        </div>
      </nav>

      {/* Fondu : le contenu qui défile s'efface dans la couleur de la page, sans limite visible.
          Présent seulement une fois la page défilée, sans animation d'opacité (plus fiable à l'affichage). */}
      {scrolled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-full h-[52px]"
          style={{
            background:
              'linear-gradient(to bottom, rgb(243 239 231) 0%, rgb(243 239 231 / 0.92) 25%, rgb(243 239 231 / 0.6) 55%, rgb(243 239 231 / 0.2) 80%, rgb(243 239 231 / 0) 100%)',
          }}
        />
      )}
    </header>

    {/* Mobile */}
    {open && (
      <div
        ref={menuRef}
        id="menu-mobile"
        className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-paper px-4 pb-8 pt-2 motion-safe:animate-fade-in lg:hidden"
      >
        <ul>
          {navLinks.map((l, i) => (
            <li
              key={l.href}
              style={{ animationDelay: `${60 + i * 60}ms` }}
              className="border-b border-rule opacity-0 motion-safe:animate-slide-up motion-reduce:opacity-100"
            >
              <div className="flex items-center">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(l.match) ? 'page' : undefined}
                  className={`flex flex-1 items-baseline gap-4 py-4 text-[1.75rem] font-semibold tracking-tight ${
                    isActive(l.match) ? 'text-accent' : ''
                  }`}
                >
                  <span className="label text-accent">0{i + 1}</span>
                  {l.label}
                </Link>
                {l.children && (
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="menu-services"
                    aria-label={servicesOpen ? 'Masquer les services' : 'Afficher les services'}
                    onClick={() => setServicesOpen((v) => !v)}
                    className="flex h-11 w-11 items-center justify-center rounded-ui border border-ink text-xl leading-none"
                  >
                    <span aria-hidden="true">{servicesOpen ? '−' : '+'}</span>
                  </button>
                )}
              </div>
              {l.children && (
                <div
                  id="menu-services"
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    servicesOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <ul className={`overflow-hidden ml-[3.1rem] border-l border-rule ${servicesOpen ? 'mb-4' : ''}`}>
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          onClick={() => setOpen(false)}
                          tabIndex={servicesOpen ? 0 : -1}
                          className="block py-2.5 pl-4 text-ink-2 active:text-accent"
                        >
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div
          style={{ animationDelay: `${60 + navLinks.length * 60}ms` }}
          className="mt-auto pt-8 opacity-0 motion-safe:animate-slide-up motion-reduce:opacity-100"
        >
          <Link href="/commencer" onClick={() => setOpen(false)} className="btn-primary w-full justify-center py-4 text-base">
            {guideLabel} <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <div className="mt-4 flex items-center justify-between gap-4">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-ui border border-ink px-5 py-3 font-semibold active:bg-paper-2"
            >
              WhatsApp <span aria-hidden="true" className="text-accent">→</span>
            </a>
            <span className="label text-right">Bénin ·<br />à distance</span>
          </div>
        </div>
      </div>
    )}
    </>
  );
};

export default Navbar;
