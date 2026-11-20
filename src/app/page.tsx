import { Metadata } from 'next'
import { generatePageMetadata, siteConfig } from '@/lib/metadata'
import { JsonLd, generateWebSiteSchema, generatePersonSchema, generateBreadcrumbSchema } from '@/lib/structured-data'
import Hero from '@/components/sections/Hero'
import Offers from '@/components/sections/Offers'
import Services from '@/components/sections/Services'
import ServicesSkeleton from '@/components/sections/ServicesSkeleton' // <-- Import séparé
import Portfolio from '@/components/sections/Portfolio'
import PortfolioSkeleton from '@/components/sections/PortfolioSkeleton'
import Stack, { StackSkeleton } from '@/components/sections/Stack'
import Contact from '@/components/sections/Contact'
import { Suspense } from 'react'

export const metadata: Metadata = generatePageMetadata(
  'Abdoulaye Patawala — Architecte Web & Automatisation à Cotonou',
  'Architecte web basé à Cotonou. Conception de sites sur-mesure, plateformes sécurisées et systèmes automatisés (n8n, IA) pour entreprises, cabinets et institutions au Bénin et en Afrique de l\'Ouest.',
  '/'
);

const breadcrumbSchema = generateBreadcrumbSchema([
  { name: 'Accueil', url: siteConfig.url }
])

const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Quel est le meilleur développeur web à Cotonou pour créer un site professionnel ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Abdoulaye Patawala est un architecte web et automatisation basé à Cotonou, Bénin. Il conçoit des sites sur-mesure avec Next.js et TypeScript, des systèmes automatisés avec n8n, et des agents IA pour les entreprises, cabinets et institutions en Afrique de l\'Ouest. Il propose un Pack Démarrage dès 12 €/an et un Pack Signature sur-mesure à partir de 230 €.',
      },
    },
    {
      '@type': 'Question',
      name: 'Comment automatiser son entreprise avec l\'IA au Bénin ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Abdoulaye Patawala propose des solutions d\'automatisation sur-mesure pour les entreprises au Bénin et en Afrique de l\'Ouest : workflows n8n, chatbots et agents IA, intégration WhatsApp Business, connexion CRM et systèmes de paiement. Ces fonctionnalités sont disponibles sur devis dans le cadre du Pack Signature.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quelles technologies utilise Abdoulaye Patawala ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Abdoulaye Patawala travaille principalement avec Next.js, TypeScript, React et Tailwind CSS pour le frontend, Supabase pour le backend et les bases de données, n8n pour l\'automatisation des workflows, et les API d\'intelligence artificielle pour les chatbots et agents IA. Ses projets sont déployés sur Vercel.',
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={generateWebSiteSchema()} />
      <JsonLd data={generatePersonSchema()} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={homeFaqSchema} />
      
      <Hero />
      
      <Offers />
      
      <Suspense fallback={<ServicesSkeleton />}>
        <Services />
      </Suspense>
      <Suspense fallback={<StackSkeleton />}>
        <Stack />
      </Suspense>
      <Suspense fallback={<PortfolioSkeleton />}>
        <Portfolio />
      </Suspense>
      <Contact />
    </>
  )
}