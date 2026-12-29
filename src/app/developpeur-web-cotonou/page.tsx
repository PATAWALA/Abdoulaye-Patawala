import type { Metadata } from 'next'
import Link from 'next/link'
import Closing from '@/components/home/Closing'
import Reveal from '@/components/home/Reveal'
import {
  JsonLd,
  generateBreadcrumbSchema,
  generateFaqSchema,
  generateProfessionalServiceSchema,
  generateProfilePageSchema,
} from '@/lib/structured-data'
import { generatePageMetadata, siteConfig } from '@/lib/metadata'
import { services } from '@/content/serviceList'
import { offres } from '@/content/offres'
import { createPublicClient } from '@/lib/supabase/public'

export const revalidate = 3600

const PATH = '/developpeur-web-cotonou'
const TITLE = 'Abdoulaye Patawala, développeur web à Cotonou : services et tarifs'

export const metadata: Metadata = generatePageMetadata(
  TITLE,
  'Développeur web à Cotonou : sites internet, plateformes, applications, agents IA et automatisations sur-mesure. Au Bénin et à distance en Afrique francophone. Suivi de 3 mois inclus.',
  PATH
)

const faq = [
  {
    q: 'Qui est Abdoulaye Patawala ?',
    a: 'Abdoulaye Patawala est un développeur web et architecte en automatisation basé à Cotonou, au Bénin, avec 4 ans d’expérience. Il conçoit des sites internet, des plateformes, des agents IA et des automatisations sur-mesure.',
  },
  {
    q: 'Où trouver un développeur web à Cotonou ?',
    a: 'Vous pouvez me contacter directement : je suis basé à Cotonou. Écrivez-moi par le formulaire de contact ou sur WhatsApp, je réponds personnellement sous 24 h.',
  },
  {
    q: 'Combien coûte un site internet à Cotonou avec vous ?',
    a: 'Le Pack Démarrage est offert, avec un nom de domaine à 12 € par an (environ 8 000 FCFA). Le Pack Signature démarre à 230 € (environ 150 000 FCFA). Les plateformes, agents IA et automatisations font l’objet d’un devis.',
  },
  {
    q: 'Travaillez-vous en dehors de Cotonou et du Bénin ?',
    a: 'Oui. Je travaille à distance avec des clients au Bénin, en Afrique francophone et ailleurs.',
  },
  {
    q: 'Que se passe-t-il après la mise en ligne ?',
    a: 'Chaque projet inclut 3 mois d’accompagnement : questions, corrections et ajustements.',
  },
]

async function getProjects(): Promise<{ slug: string; title: string; category: string | null }[]> {
  try {
    const { data } = await createPublicClient()
      .from('projects')
      .select('slug, title, category')
      .eq('published', true)
      .order('position', { ascending: true })
    return (data ?? []).filter((p) => p.slug)
  } catch {
    return []
  }
}

const sectionClass = 'border-t border-rule py-16 md:py-24'
const gridClass = 'mx-auto grid max-w-[1200px] gap-10 px-4 sm:grid-cols-[1fr_2fr] md:px-8'

export default async function DeveloppeurCotonouPage() {
  const projects = await getProjects()

  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Accueil', url: siteConfig.url },
          { name: 'Développeur web à Cotonou', url: `${siteConfig.url}${PATH}` },
        ])}
      />
      <JsonLd data={generateProfilePageSchema(PATH, TITLE)} />
      <JsonLd data={generateProfessionalServiceSchema(services)} />
      <JsonLd data={generateFaqSchema(faq)} />

      <section className="mx-auto max-w-[1200px] px-4 pb-20 pt-14 motion-safe:animate-slide-up md:px-8 md:pb-28 md:pt-24">
        <p className="label mb-8 flex gap-5">
          <span className="text-accent">00</span>
          <span>Abdoulaye Patawala</span>
        </p>
        <h1 className="max-w-[16ch] text-[clamp(2.6rem,6.5vw,5rem)] font-semibold leading-[1] tracking-[-0.04em]">
          Développeur web à Cotonou, au Bénin.
        </h1>
        <p className="mt-8 max-w-[52ch] text-lg text-ink-2 md:text-xl">
          Je suis Abdoulaye Patawala, développeur web et architecte en automatisation basé à Cotonou. Depuis 4 ans, je
          conçois des sites internet, des plateformes, des agents IA et des automatisations sur-mesure, pour des
          entreprises, des cabinets, des institutions et des indépendants, au Bénin et à distance en Afrique francophone.
        </p>
        <Link href="/contact" className="btn-primary mt-10">
          Parler de mon projet <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </section>

      <section className={sectionClass}>
        <Reveal>
          <div className={gridClass}>
            <h2 className="label self-start"><span className="mr-5 text-accent">01</span>Ce que je développe</h2>
            <ul className="space-y-8">
              {services.map((s) => (
                <li key={s.slug}>
                  <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
                    <Link href={`/services/${s.slug}`} className="transition-colors hover:text-accent">{s.name} →</Link>
                  </h3>
                  <p className="mt-2 max-w-[56ch] text-ink-2">{s.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {projects.length > 0 && (
        <section className={sectionClass}>
          <Reveal>
            <div className={gridClass}>
              <h2 className="label self-start"><span className="mr-5 text-accent">02</span>Projets livrés</h2>
              <ul className="space-y-4">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/portfolio/${p.slug}`} className="link-u">{p.title}</Link>
                    {p.category && <span className="ml-3 text-ink-2">{p.category}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>
      )}

      <section className={sectionClass}>
        <Reveal>
          <div className={gridClass}>
            <h2 className="label self-start"><span className="mr-5 text-accent">03</span>Tarifs</h2>
            <div>
              <ul className="space-y-4">
                {offres.map((o) => (
                  <li key={o.id} className="text-lg">
                    <span className="font-semibold">Pack {o.name} : {o.price}.</span>{' '}
                    <span className="text-ink-2">{o.forWho}</span>
                  </li>
                ))}
              </ul>
              <Link href="/offres" className="link-u mt-8 inline-block">Voir le détail des tarifs →</Link>
            </div>
          </div>
        </Reveal>
      </section>

      <section className={sectionClass}>
        <Reveal>
          <div className="mx-auto max-w-[1200px] px-4 md:px-8">
            <h2 className="label"><span className="mr-5 text-accent">04</span>Questions fréquentes</h2>
            <dl className="mt-10 space-y-10 sm:space-y-12">
              {faq.map((f) => (
                <div key={f.q} className="grid gap-x-10 gap-y-2 sm:grid-cols-[1fr_1.3fr]">
                  <dt className="text-xl font-semibold tracking-tight md:text-2xl">{f.q}</dt>
                  <dd className="max-w-[56ch] text-lg text-ink-2">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      <Closing />
    </>
  )
}
