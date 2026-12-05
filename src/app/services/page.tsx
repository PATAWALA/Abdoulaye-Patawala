import type { Metadata } from 'next';
import Link from 'next/link';
import Closing from '@/components/home/Closing';
import Reveal from '@/components/home/Reveal';
import { JsonLd, generateBreadcrumbSchema } from '@/lib/structured-data';
import { generatePageMetadata, siteConfig } from '@/lib/metadata';
import { services } from '@/content/serviceList';

export const metadata: Metadata = generatePageMetadata(
  'Services — Abdoulaye Patawala',
  'Sites et référencement, agents IA, automatisation : trois domaines, un seul interlocuteur. Cotonou, Bénin, à distance partout.',
  '/services'
);

const needs: Record<string, string> = {
  sites: 'Être trouvé sur Google et dans les IA.',
  'agents-ia': 'Répondre à vos clients sans y passer vos journées.',
  automatisation: 'Arrêter les tâches répétitives.',
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Accueil', url: siteConfig.url },
          { name: 'Services', url: `${siteConfig.url}/services` },
        ])}
      />

      <section className="mx-auto max-w-[1200px] px-4 pb-14 pt-14 motion-safe:animate-slide-up md:px-8 md:pb-20 md:pt-24">
        <p className="label mb-8 flex gap-5">
          <span className="text-accent">00</span>
          <span>Services</span>
        </p>
        <h1 className="max-w-[14ch] text-[clamp(2.6rem,6.5vw,5rem)] font-semibold leading-[1] tracking-[-0.04em]">
          Trois domaines, un seul interlocuteur.
        </h1>
      </section>

      <section aria-label="Liste des services" className="pb-16 md:pb-24">
        {services.map((s, i) => (
          <Reveal key={s.slug}>
            <article className="border-t border-ink py-12 md:py-16">
              <div className="mx-auto grid max-w-[1200px] gap-8 px-4 md:grid-cols-[1fr_2fr] md:px-8">
                <p className="label flex gap-5 self-start">
                  <span className="text-accent">0{i + 1}</span>
                  <span>{s.name}</span>
                </p>
                <div>
                  <p className="label mb-3">Vous voulez</p>
                  <h2 className="max-w-[20ch] text-3xl font-semibold leading-[1.1] tracking-[-0.03em] md:text-5xl">
                    {needs[s.slug]}
                  </h2>
                  <p className="mt-5 max-w-[44ch] text-ink-2">{s.summary}</p>

                  <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3" aria-label="Outils">
                    {s.tools.map((t) => (
                      <li key={t.name} className="flex items-center gap-2 text-sm text-ink-2">
                        <span
                          aria-hidden="true"
                          className="inline-block size-5 bg-ink"
                          style={{
                            maskImage: `url(/logos/${t.logo}.svg)`,
                            WebkitMaskImage: `url(/logos/${t.logo}.svg)`,
                            maskRepeat: 'no-repeat',
                            WebkitMaskRepeat: 'no-repeat',
                            maskSize: 'contain',
                            WebkitMaskSize: 'contain',
                            maskPosition: 'center',
                            WebkitMaskPosition: 'center',
                          }}
                        />
                        {t.name}
                      </li>
                    ))}
                  </ul>

                  <Link href={`/services/${s.slug}`} className="btn-primary mt-10">
                    Voir ce service <span className="arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <Closing />
    </>
  );
}
