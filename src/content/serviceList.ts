export interface ServiceExample {
  label: string;
  title: string;
  text: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  tags: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  delivers: string[];
  tools: { name: string; logo: string }[];
  example?: ServiceExample;
}

export const services: ServiceItem[] = [
  {
    slug: 'sites',
    name: 'Sites & référencement',
    tags: 'Next.js · SEO · GEO',
    summary: 'Des sites rapides, bien placés sur Google et dans les réponses des IA.',
    metaTitle: 'Création de site internet à Cotonou — Abdoulaye Patawala',
    metaDescription:
      'Sites sur-mesure, rapides et bien référencés sur Google et dans les moteurs IA, pour entreprises, cabinets et indépendants. Basé à Cotonou, à distance partout.',
    h1: 'Un site rapide, bien placé sur Google et dans les IA.',
    lead: 'Pour les entreprises, cabinets et indépendants, à Cotonou et à distance.',
    tools: [
      { name: 'Next.js', logo: 'nextdotjs' },
      { name: 'React', logo: 'react' },
      { name: 'Tailwind CSS', logo: 'tailwindcss' },
      { name: 'Supabase', logo: 'supabase' },
      { name: 'Vercel', logo: 'vercel' },
      { name: 'WhatsApp', logo: 'whatsapp' },
    ],
    delivers: [
      'Un design sur-mesure, adapté à votre image',
      'Rapide, lisible et agréable sur téléphone',
      'Référencement Google (SEO) et moteurs IA (GEO)',
      'Formulaire, WhatsApp et espace pour modifier vos contenus',
    ],
    example: {
      label: 'Exemple · Site vitrine',
      title: 'Phenix Group Decor',
      text: 'Site d’une entreprise d’aménagement paysager en Côte d’Ivoire, livré dans les délais convenus.',
    },
  },
  {
    slug: 'agents-ia',
    name: 'Agents IA',
    tags: 'Agents autonomes · WhatsApp · n8n',
    summary: 'Des assistants autonomes qui répondent, qualifient et relancent.',
    metaTitle: 'Agent IA pour entreprise — Abdoulaye Patawala',
    metaDescription:
      'Conception d’agents IA autonomes pour répondre à vos clients, qualifier les demandes, prendre des rendez-vous et relancer, sur votre site ou WhatsApp.',
    h1: 'Un assistant qui répond à vos clients, même quand vous êtes occupé.',
    lead: 'Conçu après avoir étudié votre activité, et toujours sous votre contrôle.',
    tools: [
      { name: 'Claude', logo: 'claude' },
      { name: 'n8n', logo: 'n8n' },
      { name: 'WhatsApp', logo: 'whatsapp' },
      { name: 'Supabase', logo: 'supabase' },
    ],
    delivers: [
      'Répond aux questions fréquentes, sur votre site ou WhatsApp',
      'Qualifie les demandes et propose des rendez-vous',
      'Relance les clients en attente',
      'Vous transmet un résumé clair : vous gardez la main',
    ],
  },
  {
    slug: 'automatisation',
    name: 'Automatisation',
    tags: 'n8n · API · Tableaux de bord',
    summary: 'Vos tâches répétitives connectées entre elles, sans intervention.',
    metaTitle: 'Automatisation des processus (n8n, API) — Abdoulaye Patawala',
    metaDescription:
      'Automatisation de vos tâches répétitives : connexion de vos outils, centralisation des contacts, tri automatique et tableaux de bord sur-mesure.',
    h1: 'Vos tâches répétitives, enchaînées sans vous.',
    lead: 'Vos outils connectés entre eux, et une vue claire de votre activité.',
    tools: [
      { name: 'n8n', logo: 'n8n' },
      { name: 'Make', logo: 'make' },
      { name: 'Zapier', logo: 'zapier' },
      { name: 'WhatsApp', logo: 'whatsapp' },
      { name: 'Google Sheets', logo: 'googlesheets' },
      { name: 'Supabase', logo: 'supabase' },
    ],
    delivers: [
      'Vos outils reliés : formulaires, WhatsApp, tableurs, CRM',
      'Contacts et demandes centralisés au même endroit',
      'Tri et qualification automatiques',
      'Tableaux de bord pour suivre votre activité',
    ],
    example: {
      label: 'Exemple · CRM sur-mesure',
      title: 'ODA Sources',
      text: 'Plateforme qui centralise les demandes reçues par TikTok et WhatsApp, distingue prospects et clients, et retrouve les partenaires en un clic.',
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
