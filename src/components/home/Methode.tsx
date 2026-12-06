import React from 'react';
import Sheet from './Sheet';
import MethodeSteps from './MethodeSteps';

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

      <MethodeSteps steps={steps} />
    </Sheet>
  );
}
