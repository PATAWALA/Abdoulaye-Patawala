import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createPublicClient } from '@/lib/supabase/public';
import { generatePageMetadata, siteConfig } from '@/lib/metadata';
import { JsonLd, generateBreadcrumbSchema, generateProjectSchema } from '@/lib/structured-data';
import Closing from '@/components/home/Closing';
import Reveal from '@/components/home/Reveal';

export const revalidate = 3600;

interface Props {
  params: Promise<{ slug: string }>;
}

async function getProject(slug: string) {
  const supabase = createPublicClient();
  const { data } = await supabase.from('projects').select('*').eq('slug', slug).eq('published', true).single();
  return data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return generatePageMetadata('Projet introuvable', "Ce projet n'existe pas ou a été déplacé.", `/portfolio/${slug}`);
  }

  return generatePageMetadata(
    `${project.title} | Étude de cas`,
    project.description || project.title,
    `/portfolio/${slug}`,
    project.image_url
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  // Le contenu est écrit dans l'admin, découpé par titres <h2>
  const sections: { title: string; body: string }[] = (project.content ? project.content.split('<h2>') : [])
    .filter((s: string) => s.trim())
    .map((s: string) => {
      if (!s.includes('</h2>')) return { title: '', body: s };
      const [title, ...rest] = s.split('</h2>');
      return { title: title.trim(), body: rest.join('</h2>') };
    });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Accueil', url: siteConfig.url },
    { name: 'Réalisations', url: `${siteConfig.url}/portfolio` },
    { name: project.title, url: `${siteConfig.url}/portfolio/${project.slug}` },
  ]);

  const projectSchema = generateProjectSchema({
    title: project.title,
    description: project.description || '',
    image: project.image_url,
    url: `${siteConfig.url}/portfolio/${project.slug}`,
    dateCreated: project.created_at,
  });

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={projectSchema} />

      <article>
        <header className="mx-auto max-w-[1200px] px-4 pb-12 pt-14 motion-safe:animate-slide-up md:px-8 md:pb-16 md:pt-24">
          <nav aria-label="Fil d’Ariane" className="label mb-8 flex flex-wrap gap-x-3">
            <Link href="/portfolio" className="text-accent hover:underline">← Réalisations</Link>
            <span aria-hidden="true">/</span>
            <span>{project.category}</span>
          </nav>
          <h1 className="max-w-[20ch] text-[clamp(2.2rem,5.5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            {project.title}
          </h1>
          {project.description && (
            <p className="mt-8 max-w-[56ch] text-lg text-ink-2 md:text-xl">{project.description}</p>
          )}
        </header>

        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <div className="relative aspect-[16/9] overflow-hidden rounded-ui border border-rule bg-paper-2">
            <Image
              src={project.image_url}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1136px"
              className="object-cover"
            />
          </div>

          {/* Fiche : les faits essentiels, comme un cartouche */}
          <dl className="mt-4 grid rounded-ui border border-ink px-5 sm:grid-cols-3 md:px-6">
            <div className="border-rule py-5 sm:border-r sm:pr-6">
              <dt className="label mb-1">Type</dt>
              <dd className="font-semibold">{project.category}</dd>
            </div>
            {project.result && (
              <div className="border-t border-rule py-5 sm:border-r sm:border-t-0 sm:px-6">
                <dt className="label mb-1">Résultat</dt>
                <dd className="font-semibold">{project.result}</dd>
              </div>
            )}
            {project.link && (
              <div className="border-t border-rule py-5 sm:border-t-0 sm:pl-6">
                <dt className="label mb-1">Site</dt>
                <dd>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="link-u">
                    Voir en ligne →
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>

        {/* Étude de cas */}
        <div className="mx-auto max-w-[1200px] px-4 py-16 md:px-8 md:py-24">
          {sections.length > 0 ? (
            sections.map((s, i) => (
              <Reveal key={i}>
              <section className="grid gap-4 border-t border-rule py-10 sm:grid-cols-[1fr_2fr] sm:gap-10 md:gap-12 md:py-14">
                <h2 className="label flex gap-5 self-start">
                  <span className="text-accent">0{i + 1}</span>
                  <span className="text-ink">{s.title || 'Présentation'}</span>
                </h2>
                <div className="case-body" dangerouslySetInnerHTML={{ __html: s.body }} />
              </section>
              </Reveal>
            ))
          ) : (
            <p className="label border-t border-rule pt-8">Étude de cas détaillée à venir.</p>
          )}
        </div>
      </article>

      <Closing />
    </>
  );
}
