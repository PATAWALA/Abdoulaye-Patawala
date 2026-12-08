import type { Metadata } from 'next';
import { generatePageMetadata, siteConfig } from '@/lib/metadata';
import { JsonLd, generateBreadcrumbSchema } from '@/lib/structured-data';
import Reveal from '@/components/home/Reveal';
import Link from 'next/link';
import { highlight } from '@/lib/highlight';
import { offres, signatureFeatures, suivi } from '@/content/offres';

export const metadata: Metadata = generatePageMetadata(
  'Tarifs — Abdoulaye Patawala',
  'Pack Démarrage offert (domaine 12 €/an), Pack Signature dès 230 € et Pack Architecte sur devis. Sites, agents IA et plateformes, avec un suivi de 3 mois inclus. Bénin, à distance.',
  '/offres'
);

const breadcrumbSchema = generateBreadcrumbSchema([
  { name: 'Accueil', url: siteConfig.url },
  { name: 'Tarifs', url: `${siteConfig.url}/offres` },
]);

const provider = { '@type': 'Person', name: siteConfig.author, url: siteConfig.url };

const offersSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'Service',
        name: 'Pack Démarrage',
        description: 'Site fonctionnel avec les informations de base de votre activité, connecté à WhatsApp, avec nom de domaine et hébergement pour 1 an.',
        provider,
        offers: { '@type': 'Offer', price: '12', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'Service',
        name: 'Pack Signature',
        description: 'Site vitrine multilingue de 5 pages avec vos propres images et un espace de gestion pour modifier vos contenus.',
        provider,
        offers: { '@type': 'Offer', price: '230', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': 'Service',
        name: 'Pack Architecte',
        description: 'Projet 100 % sur-mesure sur devis : agents IA, automatisations, plateformes et applications, après une étude de votre besoin.',
        provider,
      },
    },
  ],
};

const rows = [
  { label: 'Pour qui', get: (i: number) => <p>{offres[i].forWho}</p> },
  {
    label: 'Vous recevez',
    get: (i: number) => (
      <>
        <ul>
          {offres[i].receives.map((r) => (
            <li key={r} className="py-1.5 first:pt-0">{r}</li>
          ))}
        </ul>
        {offres[i].limit && <p className="mt-3 text-sm text-ink-2">{offres[i].limit}</p>}
      </>
    ),
  },
  { label: 'Suivi', get: () => <p>3 mois inclus, hors ajouts futurs.</p> },
];

export default function OffresPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={offersSchema} />

      <section className="mx-auto max-w-[1200px] px-4 pb-14 pt-14 motion-safe:animate-slide-up md:px-8 md:pb-20 md:pt-24">
        <p className="label mb-8 flex gap-5">
          <span className="text-accent">00</span>
          <span>Tarifs</span>
        </p>
        <h1 className="max-w-[14ch] text-[clamp(2.6rem,6.5vw,5rem)] font-semibold leading-[1] tracking-[-0.04em]">
          Choisissez votre point de départ.
        </h1>
        <p className="mt-8 max-w-[44ch] text-lg text-ink-2 md:text-xl">
          Trois offres. Le suivi de 3 mois est inclus dans chacune.
        </p>
      </section>

      {/* Desktop : fiche comparative */}
      <section aria-label="Comparatif des offres" className="mx-auto hidden max-w-[1200px] px-8 lg:block">
        <Reveal>
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">Comparatif des trois offres</caption>
          <colgroup>
            <col className="w-[170px]" />
            <col />
            <col />
            <col />
          </colgroup>
          <thead>
            <tr className="border-t border-ink align-top">
              <td />
              {offres.map((o) => (
                <th key={o.id} scope="col" className="border-l border-rule px-6 pb-8 pt-8 font-normal">
                  <span className="label block text-accent">{o.name}</span>
                  <span className="mt-3 block text-5xl font-semibold tracking-tight">{o.price}</span>
                  <span className="mt-2 block text-ink-2">{o.priceNote}</span>
                  <a href={o.href} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
                    {o.cta} <span className="arrow" aria-hidden="true">→</span>
                  </a>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-rule align-top">
                <th scope="row" className="label py-7 pr-4 font-normal">{r.label}</th>
                {offres.map((o, i) => (
                  <td key={o.id} className="border-l border-rule px-6 py-7">{r.get(i)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        </Reveal>
      </section>

      {/* Mobile : une fiche par offre */}
      <section aria-label="Les offres" className="mx-auto max-w-[1200px] sm:grid sm:grid-cols-3 sm:px-8 lg:hidden">
        {offres.map((o, i) => (
          <div key={o.id} className={i > 0 ? 'sm:border-l sm:border-rule' : ''}>
          <Reveal>
          <article className="border-t border-ink px-4 py-10 sm:px-5">
            <div className="mx-auto max-w-[1200px]">
              <p className="label flex gap-4"><span className="text-accent">0{i + 1}</span><span className="text-accent">{o.name}</span></p>
              <p className="mt-4 text-5xl font-semibold tracking-tight">{o.price}</p>
              <p className="mt-2 text-ink-2">{o.priceNote}</p>

              <dl className="mt-8">
                {rows.map((r) => (
                  <div key={r.label} className="py-3">
                    <dt className="label mb-2">{r.label}</dt>
                    <dd>{r.get(i)}</dd>
                  </div>
                ))}
              </dl>

              <a href={o.href} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full justify-center py-4 sm:px-3 sm:text-sm">
                {o.cta} <span className="arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </article>
          </Reveal>
          </div>
        ))}
      </section>

      {/* Détail du Pack Signature */}
      <section className="mt-16 border-t border-rule py-16 md:mt-24 md:py-24">
        <Reveal>
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 md:px-8 md:grid-cols-[1fr_2fr]">
          <p className="label self-start"><span className="mr-5 text-accent">01</span>{highlight('Pack Signature en détail')}</p>
          <ol className="grid border-t border-ink sm:grid-cols-2 sm:gap-x-10">
            {signatureFeatures.map((f, i) => (
              <li key={f} className="flex gap-4 py-2.5">
                <span className="label text-accent">0{i + 1}</span>
                <span>{f}</span>
              </li>
            ))}
          </ol>
        </div>
        </Reveal>
      </section>

      {/* Le suivi */}
      <section className="border-t border-rule py-16 md:py-24">
        <Reveal>
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 md:px-8 md:grid-cols-[1fr_2fr]">
          <p className="label self-start"><span className="mr-5 text-accent">02</span>Le suivi de 3 mois</p>
          <dl className="border-t border-ink">
            {suivi.map((s) => (
              <div key={s.k} className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[160px_1fr] sm:gap-6">
                <dt className="label">{s.k}</dt>
                <dd className="text-lg">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        </Reveal>
      </section>

      {/* Guide : renvoi vers la page dédiée */}
      <section className="border-t border-rule py-16 md:py-20">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <p className="label"><span className="mr-5 text-accent">03</span>Le guide</p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">Pas sûr de votre choix ?</h2>
            <p className="mt-3 max-w-[40ch] text-ink-2">Répondez à 4 questions, je vous dis quel pack vous convient.</p>
          </div>
          <Link href="/commencer" className="btn-primary self-start md:self-auto">
            Par où commencer ? <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

    </>
  );
}
