import React from 'react';
import Sheet from './Sheet';

const steps = [
  { title: 'Écoute', text: 'On échange sur votre activité, vos objectifs et votre budget.' },
  { title: 'Conception', text: 'Je vous propose une solution claire, avec un prix et un délai.' },
  { title: 'Livraison', text: 'Je réalise, je teste, puis je mets en ligne.' },
  { title: 'Suivi', text: '3 mois d’accompagnement : questions, corrections, ajustements.' },
];

export default function Methode() {
  return (
    <Sheet id="methode" num="04" label="Méthode">
      <h2 className="max-w-[20ch] text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
        Voici comment je travaille sur votre projet.
      </h2>
      <p className="mb-16 mt-5 text-lg text-ink-2">Quatre étapes, sans surprise.</p>

      {/* Ligne de cote : verticale sur mobile, horizontale sur desktop */}
      <ol className="relative ml-[5px] border-l border-ink md:ml-0 md:grid md:grid-cols-4 md:gap-8 md:border-l-0 md:border-t">
        {steps.map((s, i) => (
          <li key={s.title} className="relative pb-10 pl-8 last:pb-0 md:pb-0 md:pl-0 md:pt-8">
            {/* Repère de cote */}
            <span
              aria-hidden="true"
              className="absolute -left-[6px] top-[6px] h-[11px] w-[11px] bg-accent md:-top-[6px] md:left-0"
            />
            <span className="label text-accent">0{i + 1}</span>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-[1.7rem]">{s.title}</h3>
            <p className="mt-2 max-w-[30ch] text-ink-2">{s.text}</p>
          </li>
        ))}
      </ol>
    </Sheet>
  );
}
