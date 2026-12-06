import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Closing from '@/components/home/Closing'
import Reveal from '@/components/home/Reveal'
import ToolLogo from '@/components/home/ToolLogo'
import { JsonLd, generateBreadcrumbSchema, generateFaqSchema, generateServiceSchema } from '@/lib/structured-data'
import { generatePageMetadata, siteConfig } from '@/lib/metadata'
import { getService, services } from '@/content/serviceList'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const s = getService(slug)
  if (!s) return {}
  return generatePageMetadata(s.metaTitle, s.metaDescription, `/services/${s.slug}`)
}

const sectionClass = 'border-t border-rule py-16 md:py-24'
const gridClass = 'mx-auto grid max-w-[1200px] gap-10 px-4 md:grid-cols-[1fr_2fr] md:px-8'

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) notFound()

  const others = services.filter((o) => o.slug !== s.slug)
  let n = 0
  const num = () => `0${++n}`

  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Accueil', url: siteConfig.url },
          { name: 'Services', url: `${siteConfig.url}/services` },
          { name: s.name, url: `${siteConfig.url}/services/${s.slug}` },
        ])}
      />
      <JsonLd data={generateServiceSchema({ name: s.name, description: s.metaDescription, slug: s.slug })} />
      <JsonLd data={generateFaqSchema(s.faq)} />

      <section className="mx-auto max-w-[1200px] px-4 pb-20 pt-14 motion-safe:animate-slide-up md:px-8 md:pb-28 md:pt-24">
        <nav aria-label="Fil d’Ariane" className="label mb-8 flex gap-5">
          <Link href="/services" className="text-accent hover:underline">← Services</Link>
          <span>{s.name}</span>
        </nav>
        <h1 className="max-w-[18ch] text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[1] tracking-[-0.04em]">
          {s.h1}
        </h1>
        <p className="mb-10 mt-8 max-w-[44ch] text-lg text-ink-2 md:text-xl">{s.lead}</p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
          <Link href="/contact" className="btn-primary">
            Parler de mon projet <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/offres" className="link-u">Voir les offres</Link>
        </div>
      </section>

      {/* Le principe + pour qui */}
      <section className={sectionClass}>
        <Reveal>
          <div className={gridClass}>
            <h2 className="label self-start"><span className="mr-5 text-accent">{num()}</span>Le principe</h2>
            <div>
              <p className="max-w-[56ch] text-lg md:text-xl">{s.intro}</p>
              <p className="label mb-3 mt-10">Pour qui</p>
              <ul className="border-t border-ink">
                {s.forWho.map((w) => (
                  <li key={w} className="border-b border-rule py-4 text-ink-2">{w}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Ce que je livre */}
      <section className={sectionClass}>
        <Reveal>
          <div className={gridClass}>
            <h2 className="label self-start"><span className="mr-5 text-accent">{num()}</span>Ce que je livre</h2>
            <div>
              <ul className="border-t border-ink">
                {s.delivers.map((d) => (
                  <li key={d} className="border-b border-rule py-5 text-lg md:text-xl">{d}</li>
                ))}
              </ul>
              <Link href="/contact" className="btn-primary mt-10">
                Décrire mon besoin <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Outils, par catégorie */}
      <section className={sectionClass}>
        <Reveal>
          <div className={gridClass}>
            <h2 className="label self-start"><span className="mr-5 text-accent">{num()}</span>Mes outils</h2>
            <div className="space-y-10">
              {s.toolGroups.map((g) => (
                <div key={g.label}>
                  <h3 className="label mb-1">{g.label}</h3>
                  <ul className="grid grid-cols-2 border-t border-ink sm:grid-cols-3">
                    {g.tools.map((t) => (
                      <li key={t.name} className="flex items-center gap-4 border-b border-rule py-5">
                        <ToolLogo tool={t} />
                        <span className="font-semibold">{t.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {s.toolsNote && <p className="max-w-[56ch] text-ink-2">{s.toolsNote}</p>}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Exemple */}
      {s.example && (
        <section className={sectionClass}>
          <Reveal>
            <div className={gridClass}>
              <h2 className="label self-start"><span className="mr-5 text-accent">{num()}</span>{s.example.label}</h2>
              <div>
                <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">{s.example.title}</h3>
                <p className="mt-4 max-w-[52ch] text-ink-2">{s.example.text}</p>
                <Link href="/portfolio" className="link-u mt-8 inline-block">Voir les réalisations →</Link>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* Questions fréquentes */}
      <section className={sectionClass}>
        <Reveal>
          <div className={gridClass}>
            <h2 className="label self-start"><span className="mr-5 text-accent">{num()}</span>Questions fréquentes</h2>
            <div className="space-y-3">
              {s.faq.map((f) => (
                <details key={f.q} className="group rounded-ui border border-ink bg-paper open:bg-paper-2">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="text-xl text-accent transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-[60ch] px-5 pb-5 text-ink-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Autres services : maillage interne */}
      <section className={sectionClass}>
        <Reveal>
          <div className={gridClass}>
            <h2 className="label self-start"><span className="mr-5 text-accent">{num()}</span>Voir aussi</h2>
            <ul className="border-t border-ink">
              {others.map((o) => (
                <li key={o.slug} className="border-b border-rule">
                  <Link href={`/services/${o.slug}`} className="group flex items-center justify-between gap-4 py-5 hover:text-accent">
                    <span>
                      <span className="block text-2xl font-semibold tracking-tight">{o.name}</span>
                      <span className="mt-1 block text-ink-2">{o.summary}</span>
                    </span>
                    <span aria-hidden="true" className="text-xl text-accent transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <Closing />
    </>
  )
}
