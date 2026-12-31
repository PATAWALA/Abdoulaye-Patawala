'use client';

import Header from '@/components/molecules/Header';
import Footer from '@/components/molecules/Footer';
import { useEffect, useLayoutEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isAdmin = pathname.startsWith('/admin');

  // Chaque nouvelle page repart tout en haut, sans défilement animé.
  // (Les liens vers une ancre, comme /#methode, gardent leur comportement.)
  useLayoutEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  // Un lien vers la page où l'on est déjà (ex. le logo depuis /#methode).
  // Par défaut, Next défile jusqu'au début du contenu et s'arrête sous le header :
  // on prend la main (phase de capture) et on remonte vraiment tout en haut.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest('a');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname || url.hash || url.search) return;
      e.preventDefault();
      e.stopPropagation();
      if (window.location.hash) router.push(url.pathname + url.search, { scroll: false });
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  return (
    <>
      {!isAdmin && <Header />}
      <main id="contenu">{children}</main>
      {!isAdmin && pathname !== '/' && <Footer />}
    </>
  );
}