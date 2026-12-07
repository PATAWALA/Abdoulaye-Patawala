'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Step {
  title: string;
  text: string;
}

/**
 * Les étapes de la méthode, en liste typographique alignée.
 * Les étapes à venir sont estompées : elles s'allument l'une après l'autre quand on descend,
 * et celles déjà passées restent visibles. On « avance » dans la méthode en lisant.
 * Sans JavaScript, ou si l'utilisateur réduit les animations, tout est affiché d'emblée.
 */
export default function MethodeSteps({ steps }: { steps: Step[] }) {
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  // Dernière étape atteinte. Par défaut (sans JS) : toutes.
  const [reached, setReached] = useState(steps.length - 1);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setReached(-1);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          // Dans la zone de lecture, ou déjà passée au-dessus de l'écran
          if (!e.isIntersecting && e.boundingClientRect.top >= 0) return;
          const i = Number(e.target.getAttribute('data-i'));
          setReached((r) => Math.max(r, i));
          io.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -28% 0px', threshold: 0.25 }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <ol className="space-y-12 sm:space-y-14">
      {steps.map((s, i) => {
        const on = i <= reached;
        return (
          <li
            key={s.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-i={i}
            className="grid gap-x-8 gap-y-3 sm:grid-cols-[56px_minmax(0,1.15fr)_minmax(0,1fr)] sm:items-baseline md:grid-cols-[72px_minmax(0,1.15fr)_minmax(0,1fr)]"
            style={{
              opacity: on ? 1 : 0.2,
              transform: on ? 'none' : 'translateY(14px)',
              transition: 'opacity 700ms ease-out, transform 700ms ease-out',
            }}
          >
            <span className="label text-accent">0{i + 1}</span>
            <h3 className="text-[clamp(2.4rem,6vw,3.9rem)] font-semibold leading-[1] tracking-[-0.035em]">{s.title}</h3>
            <p className="max-w-[34ch] text-lg text-ink-2 md:text-xl">{s.text}</p>
          </li>
        );
      })}
    </ol>
  );
}
