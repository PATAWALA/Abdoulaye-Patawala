import { Metadata } from 'next'
import { generatePageMetadata, siteConfig } from '@/lib/metadata'
import { JsonLd, generateBreadcrumbSchema, generateProfessionalServiceSchema } from '@/lib/structured-data'
import { services } from '@/content/serviceList'
import Hero from '@/components/home/Hero'
import Services from '@/components/home/Services'
import Realisations from '@/components/home/Realisations'
import Offres from '@/components/home/Offres'
import Methode from '@/components/home/Methode'
import Closing from '@/components/home/Closing'

export const revalidate = 3600

export const metadata: Metadata = generatePageMetadata(
  'Abdoulaye Patawala — Architecte Web & Automatisation au Bénin',
  'Architecte web basé au Bénin, à distance. Conception de sites sur-mesure, plateformes sécurisées et systèmes automatisés (n8n, IA) pour entreprises, cabinets et institutions au Bénin et en Afrique de l\'Ouest.',
  '/'
);

const breadcrumbSchema = generateBreadcrumbSchema([
  { name: 'Accueil', url: siteConfig.url }
])

export default function Home() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={generateProfessionalServiceSchema(services)} />
      <Hero />
      <Services />
      <Realisations />
      <Offres />
      <Methode />
      <Closing />
    </>
  )
}
