import React from 'react';
import { getImageProps } from 'next/image';
import Link from 'next/link';
import ToolLogo from './ToolLogo';

const heroTools = [
  { name: 'Claude', logo: 'claude' },
  { name: 'OpenAI', logo: 'openai' },
  { name: 'Gemini', logo: 'googlegemini' },
  { name: 'n8n', logo: 'n8n' },
  { name: 'Supabase', logo: 'supabase' },
  { name: 'Next.js', logo: 'nextdotjs' },
];

export default function Hero() {
  // Deux images selon l'écran : le doigt désigne le titre sur desktop,
  // il pointe vers le texte au-dessus sur mobile.
  const common = {
    width: 1024,
    height: 1024,
    sizes: '(max-width: 639px) 420px, (max-width: 1023px) 40vw, 440px',
  };
  const {
    props: { srcSet: desktopSet },
  } = getImageProps({ ...common, alt: '', src: '/images/hero-pointing.png' });
  const {
    props: { srcSet: mobileSet, ...img },
  } = getImageProps({ ...common, alt: 'Abdoulaye Patawala, architecte web', src: '/images/hero-mobile.png' });

  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-16 pt-10 md:px-8 md:pb-28 md:pt-8">
      <div className="grid items-end gap-12 sm:grid-cols-[1.2fr_1fr] sm:gap-8 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div className="motion-safe:animate-slide-up">
          <h1 className="max-w-[13ch] text-[clamp(2.6rem,6.2vw,5.4rem)] font-semibold leading-[0.99] tracking-[-0.04em]">
            Sites, agents IA et plateformes <span className="whitespace-nowrap">sur-mesure.</span>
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
          className="motion-safe:animate-slide-up opacity-0 motion-reduce:opacity-100 mx-auto w-full max-w-[420px] sm:mx-0 sm:max-w-none"
        >
          <div className="relative aspect-square border-b-2 border-ink">
            <picture>
              <source media="(min-width: 640px)" srcSet={desktopSet} />
              <source media="(max-width: 639px)" srcSet={mobileSet} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                {...img}
                fetchPriority="high"
                loading="eager"
                className="absolute inset-0 h-full w-full object-contain object-bottom"
              />
            </picture>

            {/* Badge d'expérience : sur le bras qui pend (à gauche sur desktop, à droite sur mobile) */}
            <div className="absolute bottom-3 right-0 flex items-baseline gap-2.5 rounded-ui border border-ink bg-paper px-3 py-2 sm:left-0 sm:right-auto">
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
          <figcaption className="label mt-3 flex justify-between gap-4 sm:flex-col sm:gap-1 lg:flex-row lg:gap-4">
            <span>Abdoulaye Patawala</span>
            <span>Bénin · à distance</span>
          </figcaption>
        </figure>
      </div>

      {/* Les outils que j'utilise : discret, sous le hero */}
      <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-20">
        <p className="label">Je travaille avec</p>
        <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
          {heroTools.map((t) => (
            <li key={t.name} className="flex items-center gap-2.5">
              <ToolLogo tool={t} size={20} colored />
              <span className="sr-only">{t.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
