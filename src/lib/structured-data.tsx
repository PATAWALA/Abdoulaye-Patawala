import { siteConfig } from './metadata'

export function generatePersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.author,
    url: siteConfig.url,
    jobTitle: 'Architecte Web & Automatisation',
    description: 'Conception de plateformes sur-mesure et de systèmes automatisés pour entreprises, cabinets et institutions.',
    knowsAbout: ['Next.js', 'TypeScript', 'React', 'n8n', 'Supabase', 'Automatisation IA', 'Web Development'],
    worksFor: {
      '@type': 'Organization',
      name: 'Indépendant'
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Cotonou',
      addressRegion: 'Littoral',
      addressCountry: 'BJ'
    },
    sameAs: [
      'https://web.facebook.com/Patawala',
      'https://www.instagram.com/patawalaabdoulaye1900/',
      'https://x.com/AbdoulayeP79682',
      'https://www.linkedin.com/in/abdoulaye-patawala-84b138381/',
      'https://github.com/PATAWALA'
    ]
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
      item: item.url
    }))
  }
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    author: {
      '@type': 'Person',
      name: siteConfig.author
    }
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
    creator: {
      '@type': 'Person',
      name: siteConfig.author
    }
  }
}

export function JsonLd({ data }: { data: any }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
const provider = () => ({ '@type': 'Person', name: siteConfig.author, url: siteConfig.url })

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
    provider: provider(),
    areaServed: [
      { '@type': 'Country', name: 'Bénin' },
      { '@type': 'Place', name: 'Afrique de l’Ouest' },
    ],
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

/** Fiche d'activité pour la recherche locale (accueil). */
export function generateProfessionalServiceSchema(services: { name: string; slug: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${siteConfig.author} — Architecte Web & Automatisation`,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/og-default.png`,
    telephone: '+22962278090',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Cotonou',
      addressRegion: 'Littoral',
      addressCountry: 'BJ',
    },
    areaServed: [
      { '@type': 'Country', name: 'Bénin' },
      { '@type': 'Place', name: 'Afrique de l’Ouest' },
    ],
    founder: provider(),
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
