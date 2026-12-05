import React from 'react';
import { getImageProps } from 'next/image';
import Link from 'next/link';

export default function Hero() {
  // Deux images selon l'écran : le doigt désigne le titre sur desktop,
  // il pointe vers le texte au-dessus sur mobile.
  const common = {
    width: 1024,
    height: 1024,
    sizes: '(max-width: 1023px) 420px, 440px',
  };
  const {
    props: { srcSet: desktopSet },
  } = getImageProps({ ...common, alt: '', src: '/images/hero-pointing.png' });
  const {
    props: { srcSet: mobileSet, ...img },
  } = getImageProps({ ...common, alt: 'Abdoulaye Patawala, architecte web', src: '/images/hero-mobile.png' });

  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-20 pt-14 md:px-8 md:pb-32 md:pt-24">
      <div className="grid items-end gap-14 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div className="motion-safe:animate-slide-up">
          <p className="label mb-8 flex gap-5">
            <span className="text-accent">00</span>
            <span>Architecte web &amp; automatisation</span>
          </p>
          <h1 className="max-w-[13ch] text-[clamp(2.6rem,6.2vw,5.4rem)] font-semibold leading-[0.99] tracking-[-0.04em]">
            Sites, agents IA et plateformes sur-mesure.
          </h1>
          <p className="mb-10 mt-8 max-w-[40ch] text-lg text-ink-2 md:text-xl">
            Un suivi de 3 mois est inclus sur chaque projet.
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link href="/contact" className="btn-primary">
              Parler de mon projet <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/portfolio" className="link-u">Voir les réalisations</Link>
          </div>
        </div>

        <figure
          style={{ animationDelay: '150ms' }}
          className="motion-safe:animate-slide-up opacity-0 motion-reduce:opacity-100 mx-auto w-full max-w-[420px] lg:mx-0 lg:max-w-none"
        >
          <div className="relative aspect-square border-b-2 border-ink">
            <picture>
              <source media="(min-width: 1024px)" srcSet={desktopSet} />
              <source media="(max-width: 1023px)" srcSet={mobileSet} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                {...img}
                fetchPriority="high"
                loading="eager"
                className="absolute inset-0 h-full w-full object-contain object-bottom"
              />
            </picture>

            {/* Badge d'expérience : sur le bras qui pend (à gauche sur desktop, à droite sur mobile) */}
            <div className="absolute bottom-3 right-0 flex items-baseline gap-2.5 border border-ink bg-paper px-3 py-2 lg:left-0 lg:right-auto">
              <span className="text-3xl font-semibold leading-none tracking-tight">4</span>
              <span className="label leading-tight">ans<br />d’expérience</span>
            </div>

            {/* Trait d'annotation : part du bout du doigt vers le titre (desktop seulement) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-[calc(72%+10px)] top-[53.5%] hidden h-px w-[calc(28%+48px)] bg-accent lg:block"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-[calc(100%+38px)] top-[53.5%] hidden h-[7px] w-[7px] -translate-y-1/2 bg-accent lg:block"
            />
          </div>
          <figcaption className="label mt-3 flex justify-between gap-4">
            <span>Abdoulaye Patawala</span>
            <span>Cotonou, Bénin</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
