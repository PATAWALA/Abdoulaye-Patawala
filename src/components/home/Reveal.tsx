'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Apparition discrète au défilement (fondu + léger glissement, une seule fois).
 * Le contenu reste visible sans JavaScript et si l'utilisateur réduit les animations.
 */
export default function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Déjà visible au chargement : on n'anime pas, pour éviter un clignotement
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.style.transition = `opacity 600ms ease-out ${delay}ms, transform 600ms ease-out ${delay}ms`;
        el.style.opacity = '1';
        el.style.transform = 'none';
        io.disconnect();
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return <div ref={ref}>{children}</div>;
}
