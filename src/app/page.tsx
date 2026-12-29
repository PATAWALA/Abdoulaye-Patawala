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
  'Développeur web à Cotonou, Bénin — Abdoulaye Patawala',
  'Abdoulaye Patawala, développeur web à Cotonou : sites internet, plateformes, agents IA et automatisations sur-mesure, au Bénin, en Afrique francophone et à distance. Suivi de 3 mois inclus.',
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
