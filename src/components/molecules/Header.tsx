'use client';

import React from 'react';
import Link from 'next/link';
import Logo from '@/components/atoms/Logo';

/** En-tête sans menu : le logo ramène à l'accueil, les deux boutons mènent aux offres et au formulaire. */
export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-paper">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Aller au contenu
      </a>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-2 px-4 md:px-8">
        <Link href="/" aria-label="Abdoulaye Patawala — accueil">
          <Logo height={46} className="h-[24px] w-auto min-[380px]:h-[30px] sm:h-[42px]" />
        </Link>
        <div className="flex items-center gap-1.5 sm:gap-3">
          <Link href="/offres" className="whitespace-nowrap rounded-ui border border-ink px-2.5 py-[0.8rem] text-xs font-semibold hover:border-accent hover:text-accent sm:px-5 sm:text-sm">
            <span className="max-sm:hidden">Mes offres</span>
            <span className="sm:hidden">Offres</span>
          </Link>
          {/* Lien classique : la page se recharge et le formulaire s'ouvre, même depuis l'accueil. */}
          <a href="/?service=projet" className="btn-primary whitespace-nowrap !px-2.5 !text-xs sm:!px-5 sm:!text-sm">
            Parler de mon projet
          </a>
        </div>
      </div>
    </header>
  );
}
