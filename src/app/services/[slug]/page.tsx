import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Closing from '@/components/home/Closing'
import Reveal from '@/components/home/Reveal'
import { JsonLd, generateBreadcrumbSchema } from '@/lib/structured-data'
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

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) notFound()

  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: 'Accueil', url: siteConfig.url },
          { name: s.name, url: `${siteConfig.url}/services/${s.slug}` },
        ])}
      />

      <section className="mx-auto max-w-[1200px] px-4 pb-20 pt-14 motion-safe:animate-slide-up md:px-8 md:pb-28 md:pt-24">
        <p className="label mb-8 flex gap-5">
          <Link href="/services" className="text-accent hover:underline">← Services</Link>
          <span>{s.name}</span>
        </p>
        <h1 className="max-w-[18ch] text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[1] tracking-[-0.04em]">
          {s.h1}
        </h1>
        <p className="mb-10 mt-8 max-w-[44ch] text-lg text-ink-2 md:text-xl">{s.lead}</p>
        <Link href="/contact" className="btn-primary">
          Parler de mon projet <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </section>

      <section className="border-t border-rule py-16 md:py-24">
        <Reveal>
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 md:grid-cols-[1fr_2fr] md:px-8">
          <p className="label"><span className="mr-5 text-accent">01</span>Ce que je livre</p>
          <ul className="border-t border-ink">
            {s.delivers.map((d) => (
              <li key={d} className="border-b border-rule py-5 text-lg md:text-xl">{d}</li>
            ))}
          </ul>
        </div>
        </Reveal>
      </section>

      <section className="border-t border-rule py-16 md:py-24">
        <Reveal>
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 md:grid-cols-[1fr_2fr] md:px-8">
          <p className="label"><span className="mr-5 text-accent">02</span>Mes outils</p>
          <ul className="grid grid-cols-2 border-t border-ink sm:grid-cols-3">
            {s.tools.map((t) => (
              <li key={t.name} className="flex items-center gap-4 border-b border-rule py-5">
                <span
                  aria-hidden="true"
                  className="inline-block size-7 shrink-0 bg-ink"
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
                <span className="font-semibold">{t.name}</span>
              </li>
            ))}
          </ul>
        </div>
        </Reveal>
      </section>

      {s.example && (
        <section className="border-t border-rule py-16 md:py-24">
          <Reveal>
          <div className="mx-auto grid max-w-[1200px] gap-10 px-4 md:grid-cols-[1fr_2fr] md:px-8">
            <p className="label"><span className="mr-5 text-accent">03</span>{s.example.label}</p>
            <div>
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{s.example.title}</h2>
              <p className="mt-4 max-w-[52ch] text-ink-2">{s.example.text}</p>
              <Link href="/portfolio" className="link-u mt-8 inline-block">Voir les réalisations →</Link>
            </div>
          </div>
          </Reveal>
        </section>
      )}

      <Closing />
    </>
  )
}
