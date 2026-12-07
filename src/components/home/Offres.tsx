import React from 'react';
import Link from 'next/link';
import Sheet from './Sheet';

const wa = (text: string) => `https://wa.me/22962278090?text=${encodeURIComponent(text)}`;

const offers = [
  {
    name: 'Démarrage',
    price: 'Offert',
    note: 'Domaine : 12 €/an (≈ 8 000 FCFA)',
    forWho: 'Pour tester votre marché.',
    items: ['Site prêt à l’emploi', 'Tout connecté à WhatsApp', 'Hébergement pour 1 an'],
    href: wa('Bonjour Abdoulaye, je suis intéressé par le Pack Démarrage. Pouvons-nous en discuter ?'),
  },
  {
    name: 'Signature',
    price: 'Dès 230 €',
    note: '≈ 150 000 FCFA',
    forWho: 'Pour une activité installée.',
    items: ['Site vitrine de 5 pages', 'Multilingue, vos propres images', 'Espace de gestion'],
    href: wa('Bonjour Abdoulaye, je souhaite discuter du Pack Signature. Voici mon projet : '),
  },
  {
    name: 'Architecte',
    price: 'Sur devis',
    note: 'Selon l’enjeu du projet',
    forWho: 'Pour un projet ambitieux.',
    items: ['Agents IA et automatisation', 'Plateformes et tableaux de bord', 'Applications mobiles'],
    href: wa('Bonjour Abdoulaye, j’ai un projet pour le Pack Architecte (agent IA, plateforme ou application). Pouvons-nous en parler ?'),
  },
];

export default function Offres() {
  return (
    <Sheet id="offres" num="03" label="Tarifs">
      <h2 className="mb-14 max-w-[20ch] text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
        Trois façons de commencer votre projet.
      </h2>

      <div className="grid border-t border-ink sm:grid-cols-3">
        {offers.map((o) => (
          <div
            key={o.name}
            className="flex flex-col border-b border-rule py-8 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0 lg:px-8"
          >
            <p className="label text-accent">{o.name}</p>
            <h3 className="mt-4 text-4xl font-semibold tracking-tight lg:text-5xl">{o.price}</h3>
            <p className="mt-2 text-ink-2">{o.note}</p>
            <p className="mt-6 font-semibold">{o.forWho}</p>
            <ul className="mt-4">
              {o.items.map((it) => (
                <li key={it} className="py-1.5 text-ink-2">{it}</li>
              ))}
            </ul>
            <a
              href={o.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-u mt-6 inline-block self-start"
            >
              <span className="sm:hidden lg:inline">En parler sur </span>WhatsApp →
            </a>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="label">Suivi de 3 mois inclus avec chaque offre</p>
        <Link href="/offres" className="link-u self-start sm:self-auto">Le détail des tarifs →</Link>
      </div>
    </Sheet>
  );
}
