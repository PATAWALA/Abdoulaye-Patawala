import { Metadata } from 'next';

const siteConfig = {
  name: 'Abdoulaye Patawala',
  title: 'Abdoulaye Patawala | Développeur web à Cotonou, Bénin',
  description:
    'Développeur web à Cotonou, au Bénin. Sites internet, plateformes, agents IA et automatisations sur-mesure, pour le Bénin et l’Afrique francophone. Suivi de 3 mois inclus.',
  url: 'https://www.patawala.com',
  ogImage: 'https://www.patawala.com/images/og-default.png',
  locale: 'fr_FR',
  twitterHandle: '@AbdoulayeP79682',
  author: 'Abdoulaye Patawala',
  keywords: [
    'développeur web à Cotonou',
    'développeur web Afrique francophone',
    'création site internet Cotonou',
    'architecte web',
    'automatisation',
    'site web sur-mesure',
    'création site internet Bénin',
    'développeur web Bénin',
    'plateforme digitale entreprise',
    'automatisation IA',
    'n8n',
    'Next.js',
    'agent IA',
    'système automatisé',
    'site professionnel',
    'Cotonou',
    'Bénin',
    'Afrique de l\'Ouest',
    'TypeScript',
    'React',
    'Supabase',
    'cabinet',
    'institution',
    'PME',
  ],
  services: [
    'Sites web & plateformes sur-mesure',
    'Automatisation IA (n8n, agents IA, WhatsApp)',
    'Accompagnement technique & maintenance',
  ],
  location: 'Cotonou, Bénin · à distance',
  phone: '+2290162278090',
  sameAs: [
    'https://www.linkedin.com/in/abdoulaye-patawala-84b138381/',
    'https://github.com/PATAWALA',
    'https://x.com/AbdoulayeP79682',
    'https://www.instagram.com/patawalaabdoulaye1900/',
    'https://web.facebook.com/Patawala',
  ],
  email: 'patawalaabdoulaye2003@gmail.com',
};

export function generateBaseMetadata(overrides?: Partial<Metadata>): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: siteConfig.title,
      template: `%s — ${siteConfig.name}`,
    },
    description: siteConfig.description,
    keywords: siteConfig.keywords,
    authors: [{ name: siteConfig.author, url: siteConfig.url }],
    creator: siteConfig.author,
    publisher: siteConfig.author,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      url: siteConfig.url,
      siteName: siteConfig.name,
      title: siteConfig.title,
      description: siteConfig.description,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: siteConfig.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: siteConfig.title,
      description: siteConfig.description,
      images: [siteConfig.ogImage],
      creator: siteConfig.twitterHandle,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    ...overrides,
  };
}

export function generatePageMetadata(
  title: string,
  description: string,
  path: string,
  image?: string
): Metadata {
  const url = `${siteConfig.url}${path}`;

  const ogImage = image || siteConfig.ogImage;

  return generateBaseMetadata({
    // Les titres de page contiennent déjà le nom : on évite « … — Nom — Nom »
    title: { absolute: title },
    description,
    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      title,
      description,
      url,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
      creator: siteConfig.twitterHandle,
    },
    alternates: {
      canonical: url,
    },
  });
}

export { siteConfig };
