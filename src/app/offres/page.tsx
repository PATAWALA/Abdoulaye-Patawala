import type { Metadata } from 'next';
import { generatePageMetadata, siteConfig } from '@/lib/metadata';
import { JsonLd, generateBreadcrumbSchema } from '@/lib/structured-data';
import OffresContent from './OffresContent';

export const metadata: Metadata = generatePageMetadata(
  'Mes Offres — Abdoulaye Patawala',
  'Pack Démarrage dès 12 €/an ou Pack Signature sur-mesure à partir de 230 €. Création de site internet professionnel, automatisation IA (n8n, agents IA) et accompagnement technique à Cotonou, Bénin. Architecte web indépendant en Afrique de l\'Ouest.',
  '/offres'
);

const breadcrumbSchema = generateBreadcrumbSchema([
  { name: 'Accueil', url: siteConfig.url },
  { name: 'Offres', url: `${siteConfig.url}/offres` },
]);

const offersSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'Service',
        name: 'Pack Démarrage',
        description: 'Présence en ligne clé en main pour professionnels à Cotonou : maquette prête à l\'emploi, nom de domaine .com, bouton WhatsApp et hébergement inclus. Idéal pour tester sa visibilité en ligne au Bénin.',
        provider: {
          '@type': 'Person',
          name: siteConfig.author,
          url: siteConfig.url,
        },
        areaServed: [
          { '@type': 'Country', name: 'BJ' },
          { '@type': 'Place', name: 'Afrique de l\'Ouest' },
        ],
        offers: {
          '@type': 'Offer',
          price: '12',
          priceCurrency: 'EUR',
          priceValidUntil: '2027-12-31',
          availability: 'https://schema.org/InStock',
        },
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'Service',
        name: 'Pack Signature',
        description: 'Site professionnel sur-mesure à partir de 230 € : design personnalisé, SEO, formulaire intelligent. Options sur devis : automatisation n8n, agents IA, espace client sécurisé, intégration CRM. Accompagnement technique de 3 mois inclus.',
        provider: {
          '@type': 'Person',
          name: siteConfig.author,
          url: siteConfig.url,
        },
        areaServed: [
          { '@type': 'Country', name: 'BJ' },
          { '@type': 'Place', name: 'Afrique de l\'Ouest' },
        ],
        offers: {
          '@type': 'Offer',
          price: '230',
          priceCurrency: 'EUR',
          priceValidUntil: '2027-12-31',
          availability: 'https://schema.org/InStock',
        },
      },
    },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Combien coûte la création d\'un site internet professionnel à Cotonou ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Abdoulaye Patawala propose deux formules : le Pack Démarrage à 12 €/an (≈ 8 000 FCFA) pour une présence en ligne simple avec domaine .com et hébergement, et le Pack Signature à partir de 230 € (≈ 150 000 FCFA) pour un site sur-mesure avec design personnalisé, SEO et accompagnement de 3 mois. Les fonctionnalités avancées (automatisation, agents IA, espace client) sont disponibles sur devis.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qui est Abdoulaye Patawala ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Abdoulaye Patawala est un architecte web et automatisation basé à Cotonou, au Bénin. Il conçoit des plateformes sur-mesure, des systèmes automatisés avec n8n, et des agents IA pour les entreprises, cabinets et institutions en Afrique de l\'Ouest. Il travaille avec Next.js, TypeScript, Supabase et les outils d\'intelligence artificielle.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quelle est la différence entre le Pack Démarrage et le Pack Signature ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Le Pack Démarrage (12 €/an) offre une maquette de site prête à l\'emploi avec domaine .com et hébergement — idéal pour tester sa présence en ligne. Le Pack Signature (à partir de 230 €) est un site entièrement conçu sur-mesure : design unique, SEO, formulaire intelligent et 3 mois d\'accompagnement. Les options avancées comme l\'automatisation n8n, les agents IA ou l\'espace client sécurisé sont disponibles sur devis selon les besoins.',
      },
    },
    {
      '@type': 'Question',
      name: 'Peut-on ajouter de l\'automatisation ou un agent IA à son site ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Oui. Avec le Pack Signature, des fonctionnalités avancées sont disponibles sur devis : automatisation des tâches avec n8n et IA, chatbots et agents IA sur-mesure, espace client sécurisé, et intégration de systèmes externes (CRM, paiement, WhatsApp). Le tarif final s\'adapte aux besoins réels du projet.',
      },
    },
  ],
};

export default function OffresPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={offersSchema} />
      <JsonLd data={faqSchema} />
      <OffresContent />
    </>
  );
}
