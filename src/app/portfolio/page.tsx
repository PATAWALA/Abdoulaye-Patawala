import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { createPublicClient } from '@/lib/supabase/public';
import { generatePageMetadata, siteConfig } from '@/lib/metadata';
import { JsonLd, generateBreadcrumbSchema } from '@/lib/structured-data';
import Closing from '@/components/home/Closing';
import Reveal from '@/components/home/Reveal';

export const metadata: Metadata = generatePageMetadata(
  'Réalisations — Abdoulaye Patawala',
  'Études de cas : plateforme LMS, CRM sur-mesure, tunnel de vente et site vitrine, livrés pour de vrais clients en Afrique de l’Ouest.',
  '/portfolio'
);

export const revalidate = 3600;

const breadcrumbSchema = generateBreadcrumbSchema([
  { name: 'Accueil', url: siteConfig.url },
  { name: 'Réalisations', url: `${siteConfig.url}/portfolio` },
]);

interface Project {
  id: number;
  slug: string | null;
  title: string;
  category: string;
  image_url: string;
  description: string | null;
  result: string | null;
}

export default async function PortfolioPage() {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from('projects')
    .select('id, slug, title, category, image_url, description, result')
    .eq('published', true)
    .order('position', { ascending: true })
    .order('created_at', { ascending: false });
  const projects = (data as Project[]) ?? [];

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="mx-auto max-w-[1200px] px-4 pb-16 pt-14 motion-safe:animate-slide-up md:px-8 md:pb-24 md:pt-24">
        <p className="label mb-8 flex gap-5">
          <span className="text-accent">00</span>
          <span>Réalisations</span>
        </p>
        <h1 className="max-w-[14ch] text-[clamp(2.6rem,6.5vw,5rem)] font-semibold leading-[1] tracking-[-0.04em]">
          Des projets livrés, pour de vrais clients.
        </h1>
        <p className="mt-8 max-w-[44ch] text-lg text-ink-2 md:text-xl">
          {projects.length > 0 ? `${projects.length} études de cas. ` : ''}Chacune raconte le besoin, la solution et le résultat.
        </p>
      </section>

      <section aria-label="Liste des réalisations">
        {projects.map((p, i) => {
          const href = p.slug ? `/portfolio/${p.slug}` : '/portfolio';
          return (
            <Reveal key={p.id}>
            <article className="border-t border-rule py-14 md:py-20">
              <Link
                href={href}
                className="group mx-auto grid max-w-[1200px] gap-8 px-4 md:grid-cols-12 md:items-center md:gap-10 md:px-8 lg:gap-12"
              >
                <div className={`md:col-span-7 ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-ui border border-rule bg-paper-2">
                    <Image
                      src={p.image_url}
                      alt={p.title}
                      fill
                      sizes="(max-width: 767px) 100vw, 700px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                <div className={`md:col-span-5 ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                  <p className="label flex gap-4">
                    <span className="text-accent">0{i + 1}</span>
                    <span>{p.category}</span>
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-accent md:text-4xl">
                    {p.title}
                  </h2>
                  {p.description && (
                    <p className="mt-4 line-clamp-4 max-w-[48ch] text-ink-2">{p.description}</p>
                  )}
                  {p.result && (
                    <p className="mt-6 border-t border-ink pt-4">
                      <span className="label mb-1 block">Résultat</span>
                      <span className="font-semibold">{p.result}</span>
                    </p>
                  )}
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-accent">
                    Voir l’étude de cas
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            </article>
            </Reveal>
          );
        })}
      </section>

      <Closing />
    </>
  );
}
