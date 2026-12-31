import React from 'react';
import { getImageProps } from 'next/image';
import Link from 'next/link';
import { services } from '@/content/serviceList';

const wa = (text: string) => `https://wa.me/22962278090?text=${encodeURIComponent(text)}`;

export default function Hero() {
  // Deux images selon l'écran : sur ordinateur le doigt désigne les services à gauche,
  // sur téléphone la photo passe dessous et pointe vers le haut.
  const common = { width: 1024, height: 1024, sizes: '(max-width: 1023px) 420px, 480px' };
  const {
    props: { srcSet: desktopSet },
  } = getImageProps({ ...common, alt: '', src: '/images/hero-pointing.png' });
  const {
    props: { srcSet: mobileSet, ...img },
  } = getImageProps({ ...common, alt: 'Abdoulaye Patawala, développeur web à Cotonou, désigne ses services', src: '/images/hero-mobile.png' });

  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-16 pt-6 md:px-8 md:pb-24">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16">
        <div className="min-w-0 motion-safe:animate-slide-up">
          <h1 className="text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            <span className="label mb-4 block text-accent">Développeur web à Cotonou, Bénin</span>
            De quoi avez-vous besoin&nbsp;?
          </h1>
          <p className="mb-6 mt-3 text-lg text-ink-2">Touchez un service : on en parle directement sur WhatsApp.</p>

          <ul className="border-t border-ink">
            {services.map((s, i) => (
              <li key={s.slug} className="flex items-stretch border-b border-rule">
                <a
                  href={wa(`Bonjour Abdoulaye, je vous écris au sujet de : ${s.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 flex-1 items-center gap-3 py-3.5 hover:text-accent sm:gap-4"
                >
                  <span className="label text-accent">0{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-2xl font-semibold tracking-tight">{s.name}</span>
                    <span className="block text-sm text-ink-2">{s.summary}</span>
                  </span>
                  <span aria-hidden="true" className="text-2xl transition-transform group-hover:translate-x-1">→</span>
                </a>
                <Link
                  href={`/services/${s.slug}`}
                  aria-label={`En savoir plus : ${s.name}`}
                  className="label ml-3 flex items-center border-l border-rule pl-3 hover:text-accent max-[360px]:hidden sm:ml-4 sm:pl-4"
                >
                  Détails
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/offres" className="link-u">Voir mes offres</Link>
            <Link href="/portfolio" className="link-u">Voir les réalisations</Link>
          </p>
        </div>

        <figure className="mx-auto w-full max-w-[420px] lg:max-w-[480px]">
          <div className="relative aspect-square border-b-2 border-ink">
            <picture>
              <source media="(min-width: 1024px)" srcSet={desktopSet} />
              <source media="(max-width: 1023px)" srcSet={mobileSet} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...img} fetchPriority="high" loading="eager" className="absolute inset-0 h-full w-full object-contain object-bottom" />
            </picture>
            <div className="absolute bottom-3 right-0 flex items-baseline gap-2.5 rounded-ui border border-ink bg-paper px-3 py-2">
              <span className="text-3xl font-semibold leading-none tracking-tight">4</span>
              <span className="label leading-tight">ans<br />d’expérience</span>
            </div>
          </div>
          <figcaption className="label mt-3 flex flex-wrap justify-between gap-x-4 gap-y-1">
            <span>Abdoulaye Patawala</span>
            <Link href="/developpeur-web-cotonou" className="hover:text-accent">Cotonou, Bénin · à distance</Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
