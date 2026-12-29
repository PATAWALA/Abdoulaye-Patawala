import { siteConfig } from './metadata'

/* Identifiants stables : Google et les moteurs IA relient ainsi toutes les fiches à la même personne. */
const PERSON_ID = `${siteConfig.url}/#person`
const BUSINESS_ID = `${siteConfig.url}/#business`
const WEBSITE_ID = `${siteConfig.url}/#website`

const address = {
  '@type': 'PostalAddress',
  addressLocality: 'Cotonou',
  addressRegion: 'Littoral',
  addressCountry: 'BJ',
}

const areaServed = [
  { '@type': 'City', name: 'Cotonou' },
  { '@type': 'Country', name: 'Bénin' },
  { '@type': 'Place', name: 'Afrique francophone' },
]

/** Référence courte vers la fiche complète (posée sur toutes les pages par le layout). */
const person = () => ({ '@type': 'Person', '@id': PERSON_ID, name: siteConfig.author, url: siteConfig.url })

export function generatePersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: siteConfig.author,
    alternateName: ['Patawala Abdoulaye', 'Patawala'],
    url: siteConfig.url,
    image: `${siteConfig.url}/images/hero-pointing.png`,
    jobTitle: ['Développeur web', 'Architecte Web & Automatisation'],
    description:
      'Développeur web à Cotonou, au Bénin. Sites internet, plateformes, agents IA et automatisations sur-mesure, pour le Bénin et l’Afrique francophone.',
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Développeur web',
      occupationLocation: { '@type': 'City', name: 'Cotonou' },
    },
    knowsAbout: [
      'Développement web',
      'Création de sites internet',
      'Next.js',
      'React',
      'TypeScript',
      'Supabase',
      'n8n',
      'Automatisation',
      'Agents IA',
      'Référencement (SEO et GEO)',
    ],
    knowsLanguage: 'fr',
    telephone: siteConfig.phone,
    address,
    workLocation: { '@type': 'Place', name: 'Cotonou, Bénin', address },
    sameAs: siteConfig.sameAs,
  }
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: 'fr',
    author: person(),
    publisher: person(),
  }
}

export function generateProjectSchema(project: {
  title: string
  description: string
  image: string
  url: string
  dateCreated: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    image: project.image,
    url: project.url,
    dateCreated: project.dateCreated,
    creator: person(),
  }
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // « < » est échappé : un titre saisi dans l'admin ne peut pas fermer la balise
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

/** Une page de service : ce que c'est, qui le fournit, où. */
export function generateServiceSchema(service: {
  name: string
  description: string
  slug: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: `${siteConfig.url}/services/${service.slug}`,
    provider: person(),
    areaServed,
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: `${siteConfig.url}/contact` },
  }
}

/** Questions fréquentes affichées sur la page. */
export function generateFaqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  }
}

/** Page « à propos de la personne » : celle qui répond à « développeur web à Cotonou ». */
export function generateProfilePageSchema(path: string, name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name,
    url: `${siteConfig.url}${path}`,
    inLanguage: 'fr',
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: person(),
  }
}

/** Fiche d'activité pour la recherche locale (accueil et page Cotonou). */
export function generateProfessionalServiceSchema(services: { name: string; slug: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': BUSINESS_ID,
    name: `${siteConfig.author} — Développeur web à Cotonou`,
    description: siteConfig.description,
    url: siteConfig.url,
    image: siteConfig.ogImage,
    telephone: siteConfig.phone,
    address,
    areaServed,
    founder: person(),
    sameAs: siteConfig.sameAs,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: `${siteConfig.url}/services/${s.slug}` },
      })),
    },
  }
}
