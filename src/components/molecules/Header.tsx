'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/atoms/Logo';

const whatsapp =
  'https://wa.me/22962278090?text=Bonjour%20Abdoulaye%2C%20je%20souhaite%20discuter%20de%20mon%20projet.';

/** En-tête sans menu : le logo ramène à l'accueil, les boutons servent à me contacter. */
export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-paper">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Aller au contenu
      </a>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 md:px-8">
        <Link href="/" aria-label="Abdoulaye Patawala — accueil">
          <Logo height={46} className="h-[36px] w-auto sm:h-[42px]" />
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          {pathname !== '/' && (
            <Link href="/" className="rounded-ui border border-ink px-4 py-[0.8rem] text-sm font-semibold hover:border-accent hover:text-accent">
              Me contacter
            </Link>
          )}
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`btn-primary !px-4 !text-sm ${pathname !== '/' ? 'max-[430px]:!hidden' : ''}`}>
            WhatsApp <span className="arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </header>
  );
}
