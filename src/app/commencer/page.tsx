import type { Metadata } from 'next';
import Link from 'next/link';
import { generatePageMetadata, siteConfig } from '@/lib/metadata';
import { JsonLd, generateBreadcrumbSchema } from '@/lib/structured-data';
import PackGuide from '@/components/molecules/PackGuide';

export const metadata: Metadata = generatePageMetadata(
  'Répondez à 4 questions, je vous recommande le pack qui vous convient — Abdoulaye Patawala',
  'Répondez à 4 questions en une minute : je vous dis lequel des trois packs (Démarrage, Signature ou Architecte) correspond à votre projet.',
  '/commencer'
);

const breadcrumbSchema = generateBreadcrumbSchema([
  { name: 'Accueil', url: siteConfig.url },
  { name: 'Tarifs', url: `${siteConfig.url}/offres` },
  { name: 'Par où commencer ?', url: `${siteConfig.url}/commencer` },
]);

export default function CommencerPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="mx-auto max-w-[1200px] px-4 pb-24 pt-10 motion-safe:animate-slide-up md:px-8 md:pb-32 md:pt-14">
        <Link href="/" className="link-u mb-10 inline-block text-sm md:mb-14">← Retour à l’accueil</Link>

        <PackGuide
          aside={
            <>
              <p className="label mb-6 flex gap-5">
                <span className="text-accent">00</span>
                <span>Le guide</span>
              </p>
              <h1 className="max-w-[20ch] text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                Répondez à 4 questions, je vous recommande le pack qui vous convient.
              </h1>
              <p className="mt-6 max-w-[34ch] text-lg text-ink-2">
                Pas besoin de savoir exactement ce qu’il vous faut : on part de votre situation.
              </p>
              <p className="label mt-6">Gratuit · 1 minute · Sans engagement</p>
            </>
          }
        />

        <p className="mt-20 flex flex-wrap gap-x-8 gap-y-3 text-ink-2">
          <span>
            Vous savez déjà ce qu’il vous faut ?{' '}
            <Link href="/contact" className="link-u">Je préfère décrire mon projet →</Link>
          </span>
        </p>
      </section>
    </>
  );
}
