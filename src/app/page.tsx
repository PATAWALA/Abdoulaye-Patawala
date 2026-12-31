import { Metadata } from 'next'
import { getImageProps } from 'next/image'
import { generatePageMetadata, siteConfig } from '@/lib/metadata'
import { JsonLd, generateBreadcrumbSchema, generateProfessionalServiceSchema } from '@/lib/structured-data'
import { services } from '@/content/serviceList'
import Assistant from '@/components/home/Assistant'

export const revalidate = 3600

export const metadata: Metadata = generatePageMetadata(
  'Développeur web à Cotonou, Bénin — Abdoulaye Patawala',
  'Abdoulaye Patawala, développeur web à Cotonou : sites internet, plateformes, agents IA et automatisations sur-mesure, au Bénin, en Afrique francophone et à distance. Suivi de 3 mois inclus.',
  '/'
);

const breadcrumbSchema = generateBreadcrumbSchema([
  { name: 'Accueil', url: siteConfig.url }
])

export default function Home() {
  // Deux images selon l'écran : sur ordinateur le doigt désigne les choix à gauche,
  // sur téléphone la photo passe dessous et pointe vers le haut.
  const common = { width: 1024, height: 1024, sizes: '(max-width: 1023px) 420px, 480px' }
  const {
    props: { srcSet: desktopSet },
  } = getImageProps({ ...common, alt: '', src: '/images/hero-pointing.png' })
  const {
    props: { srcSet: mobileSet, ...img },
  } = getImageProps({ ...common, alt: 'Abdoulaye Patawala, développeur web à Cotonou, désigne ses services', src: '/images/hero-mobile.png' })

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={generateProfessionalServiceSchema(services)} />

      <section className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-10 px-4 pb-12 pt-6 md:px-8 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <Assistant />

        <figure className="mx-auto w-full max-w-[420px] lg:sticky lg:top-24 lg:max-w-[480px] lg:self-start">
          <div className="relative aspect-square border-b-2 border-ink">
            <picture>
              <source media="(min-width: 1024px)" srcSet={desktopSet} />
              <source media="(max-width: 1023px)" srcSet={mobileSet} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...img} fetchPriority="high" loading="eager" className="absolute inset-0 h-full w-full object-contain object-bottom" />
            </picture>
            <div className="absolute bottom-3 right-0 flex items-baseline gap-2.5 rounded-ui border border-ink bg-paper px-3 py-2">
              <span className="text-3xl font-semibold leading-none tracking-tight">4</span>
              <span className="label leading-tight">ans<br />d’expérience</span>
            </div>
          </div>
          <figcaption className="label mt-3">Abdoulaye Patawala · Réponse sous 24 h · Suivi 3 mois inclus</figcaption>
        </figure>
      </section>
    </>
  )
}
