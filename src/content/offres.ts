const wa = (text: string) => `https://wa.me/22962278090?text=${encodeURIComponent(text)}`;

export interface Offre {
  id: 'demarrage' | 'signature' | 'architecte';
  name: string;
  price: string;
  priceNote: string;
  cta: string;
  href: string;
  forWho: string;
  receives: string[];
  limit?: string;
}

export const offres: Offre[] = [
  {
    id: 'demarrage',
    name: 'Démarrage',
    price: 'Offert',
    priceNote: 'Frais de réservation du domaine : 12 €/an (≈ 8 000 FCFA)',
    cta: 'Discuter du Pack Démarrage',
    href: wa('Bonjour Abdoulaye, je suis intéressé par le Pack Démarrage. Pouvons-nous en discuter ?'),
    forWho: 'Tester son marché en ligne.',
    receives: [
      'Un site fonctionnel avec toutes les informations de base de votre activité',
      'Tout connecté à WhatsApp',
      'Nom de domaine et hébergement pour 1 an',
    ],
    limit: 'Modèle fixe : les modifications sur-mesure ne sont pas incluses.',
  },
  {
    id: 'signature',
    name: 'Signature',
    price: 'Dès 230 €',
    priceNote: '≈ 150 000 FCFA',
    cta: 'Discuter du Pack Signature',
    href: wa('Bonjour Abdoulaye, je souhaite discuter du Pack Signature. Voici mon projet : '),
    forWho: 'Une activité installée, qui veut un site à son image.',
    receives: [
      'Un site vitrine de 5 pages avec vos propres images',
      'Multilingue',
      'Un espace de gestion : vous modifiez vous-même vos contenus',
      'Une étude de vos besoins : site, plateforme ou SaaS',
      '8 fonctionnalités, détaillées plus bas',
    ],
  },
  {
    id: 'architecte',
    name: 'Architecte',
    price: 'Sur devis',
    priceNote: 'Le prix s’adapte au problème à résoudre.',
    cta: 'Parler de mon projet',
    href: wa('Bonjour Abdoulaye, j’ai un projet pour le Pack Architecte. Pouvons-nous en parler ?'),
    forWho: 'Un projet qui demande une vraie étude : plateforme, agent IA, automatisation, application.',
    receives: [
      'Une solution 100 % sur-mesure',
      'Une étude de votre besoin avant de commencer',
      'Agents IA, automatisations, plateformes, applications',
    ],
  },
];

export const signatureFeatures = [
  'Site vitrine de 5 pages',
  'Design personnalisé, avec vos propres images',
  'Multilingue',
  'Espace de gestion pour modifier vos contenus',
  'WhatsApp connecté',
  'Formulaire de contact',
  'Installable sur téléphone',
  'Référencement Google et moteurs IA (SEO)',
];

export const suivi = [
  { k: 'Inclus', v: 'Un accompagnement technique de 3 mois, avec chaque offre.' },
  { k: 'Non inclus', v: 'Les ajouts futurs : nouvelles pages, nouvelles fonctionnalités.' },
  { k: 'Après les 3 mois', v: 'Toute mise à jour est facturée selon l’ampleur du besoin.' },
];
