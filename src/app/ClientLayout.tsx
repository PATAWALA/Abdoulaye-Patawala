'use client';

import Navbar from '@/components/molecules/Navbar';
import Footer from '@/components/molecules/Footer';
import { useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  // Chaque nouvelle page repart tout en haut, sans défilement animé.
  // (Les liens vers une ancre, comme /#methode, gardent leur comportement.)
  useLayoutEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <>
      {!isAdmin && <Navbar />}
      <main id="contenu">{children}</main>
      {!isAdmin && <Footer />}
    </>
  );
}