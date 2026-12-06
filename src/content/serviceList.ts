export interface ServiceExample {
  label: string;
  title: string;
  text: string;
}

export interface Tool {
  name: string;
  /** Nom du fichier dans public/logos (sans .svg). Sans logo : une pastille avec l'initiale. */
  logo?: string;
}

export interface ToolGroup {
  label: string;
  tools: Tool[];
}

export interface Faq {
  q: string;
  a: string;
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
  intro: string;
  forWho: string[];
  toolGroups: ToolGroup[];
  toolsNote?: string;
  delivers: string[];
  faq: Faq[];
  example?: ServiceExample;
}

const suivi: Faq = {
  q: 'Le suivi est-il inclus ?',
  a: 'Oui. Chaque projet inclut 3 mois d’accompagnement : questions, corrections et ajustements.',
};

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
    intro:
      'Votre site est votre premier commercial : il doit se charger vite, se lire facilement sur téléphone et donner envie de vous contacter. Je le conçois sur-mesure, avec le référencement (SEO) pensé dès le départ, y compris pour les réponses des moteurs IA (GEO).',
    forWho: [
      'Entreprises qui veulent être trouvées sur Google',
      'Cabinets et professions libérales',
      'Indépendants qui lancent leur activité',
    ],
    toolGroups: [
      {
        label: 'Création',
        tools: [
          { name: 'Next.js', logo: 'nextdotjs' },
          { name: 'React', logo: 'react' },
          { name: 'TypeScript', logo: 'typescript' },
          { name: 'Tailwind CSS', logo: 'tailwindcss' },
        ],
      },
      { label: 'Applications', tools: [{ name: 'PWA', logo: 'pwa' }] },
      { label: 'Données et hébergement', tools: [{ name: 'Supabase', logo: 'supabase' }, { name: 'Vercel', logo: 'vercel' }] },
      { label: 'Référencement et contact', tools: [{ name: 'Google Search Console', logo: 'googlesearchconsole' }, { name: 'WhatsApp', logo: 'whatsapp' }] },
    ],
    delivers: [
      'Un design sur-mesure, adapté à votre image',
      'Rapide, lisible et agréable sur téléphone',
      'Référencement Google (SEO) et moteurs IA (GEO)',
      'Formulaire, WhatsApp et espace pour modifier vos contenus',
    ],
    faq: [
      suivi,
      {
        q: 'Combien coûte un site ?',
        a: 'Le Pack Démarrage est offert, avec un nom de domaine à 12 € par an. Le Pack Signature démarre à 230 €. Pour un besoin plus large, je vous remets un devis.',
      },
      {
        q: 'Puis-je modifier mon site moi-même ?',
        a: 'Avec le Pack Signature, oui : un espace de gestion vous permet de changer vous-même vos textes et vos images.',
      },
      {
        q: 'Travaillez-vous à distance ?',
        a: 'Oui. Je suis basé à Cotonou et je travaille avec des clients partout, à distance.',
      },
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
    intro:
      'Un agent IA est un assistant autonome : il comprend les demandes, répond, trie et relance, puis vous transmet l’essentiel. Je le conçois après avoir étudié votre activité, avec des règles claires que nous définissons ensemble.',
    forWho: [
      'Entreprises qui reçoivent beaucoup de messages répétitifs',
      'Équipes qui répondent aux clients sur WhatsApp',
      'Activités qui veulent relancer sans y passer leurs journées',
    ],
    toolGroups: [
      {
        label: 'Modèles',
        tools: [
          { name: 'Claude', logo: 'claude' },
          { name: 'OpenAI', logo: 'openai' },
          { name: 'Gemini', logo: 'googlegemini' },
          { name: 'Mistral', logo: 'mistralai' },
        ],
      },
      {
        label: 'Agents et orchestration',
        tools: [{ name: 'OpenClaw', logo: 'openclaw' }, { name: 'Hermes Agent', logo: 'hermesagent' }, { name: 'n8n', logo: 'n8n' }],
      },
      { label: 'Canaux et données', tools: [{ name: 'WhatsApp', logo: 'whatsapp' }, { name: 'Supabase', logo: 'supabase' }] },
    ],
    toolsNote:
      'Les modèles et les agents évoluent vite. Je choisis ceux qui conviennent le mieux à votre besoin et à votre budget : cette liste change, mon approche non.',
    delivers: [
      'Répond aux questions fréquentes, sur votre site ou WhatsApp',
      'Qualifie les demandes et propose des rendez-vous',
      'Relance les clients en attente',
      'Vous transmet un résumé clair : vous gardez la main',
    ],
    faq: [
      {
        q: 'Qu’est-ce qu’un agent IA ?',
        a: 'Un assistant capable d’agir seul sur des tâches précises : répondre à une question, qualifier une demande, proposer un rendez-vous, relancer un client.',
      },
      {
        q: 'Quel modèle d’IA utilisez-vous ?',
        a: 'Celui qui convient le mieux à votre besoin et à votre budget : Claude, OpenAI, Gemini, Mistral… Les modèles évoluent vite, et j’adapte l’agent quand un meilleur choix apparaît.',
      },
      {
        q: 'Gardons-nous le contrôle ?',
        a: 'Oui. L’agent suit des règles que nous définissons ensemble, et vous recevez un résumé clair de ses échanges.',
      },
      {
        q: 'Combien coûte un agent IA ?',
        a: 'Un agent relève du Pack Architecte : après une étude de votre besoin, je vous remets un devis adapté.',
      },
      suivi,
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
    intro:
      'Automatiser, c’est faire s’enchaîner vos outils sans intervention : une demande reçue sur WhatsApp ou par formulaire est enregistrée, triée et suivie automatiquement. Vous gagnez du temps, et vous voyez tout dans un tableau de bord clair.',
    forWho: [
      'Équipes qui recopient les mêmes informations d’un outil à l’autre',
      'Entreprises dont les demandes arrivent par plusieurs canaux',
      'Dirigeants qui veulent une vue claire de leur activité',
    ],
    toolGroups: [
      {
        label: 'Automatisation',
        tools: [{ name: 'n8n', logo: 'n8n' }, { name: 'Make', logo: 'make' }, { name: 'Zapier', logo: 'zapier' }],
      },
      {
        label: 'API et données',
        tools: [{ name: 'API', logo: 'api' }, { name: 'Google Sheets', logo: 'googlesheets' }, { name: 'Supabase', logo: 'supabase' }],
      },
      { label: 'Canaux', tools: [{ name: 'WhatsApp', logo: 'whatsapp' }] },
    ],
    delivers: [
      'Vos outils reliés : formulaires, WhatsApp, tableurs, CRM',
      'Contacts et demandes centralisés au même endroit',
      'Tri et qualification automatiques',
      'Tableaux de bord pour suivre votre activité',
    ],
    faq: [
      {
        q: 'Quelles tâches peut-on automatiser ?',
        a: 'Les tâches répétitives et prévisibles : enregistrer une demande, la classer, prévenir la bonne personne, relancer, mettre à jour un tableau.',
      },
      {
        q: 'Dois-je changer mes outils ?',
        a: 'Pas forcément. Je relie d’abord ce que vous utilisez déjà : formulaires, WhatsApp, tableurs, CRM.',
      },
      {
        q: 'Avez-vous un exemple concret ?',
        a: 'Pour ODA Sources, j’ai conçu un CRM sur-mesure qui centralise les demandes reçues par TikTok et WhatsApp.',
      },
      {
        q: 'Combien coûte une automatisation ?',
        a: 'Cela dépend de l’enjeu. Elle relève du Pack Architecte : après une étude de votre besoin, je vous remets un devis.',
      },
      suivi,
    ],
    example: {
      label: 'Exemple · CRM sur-mesure',
      title: 'ODA Sources',
      text: 'Plateforme qui centralise les demandes reçues par TikTok et WhatsApp, distingue prospects et clients, et retrouve les partenaires en un clic.',
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Tous les outils d'un service, sans doublon. */
export const allTools = (s: ServiceItem): Tool[] => s.toolGroups.flatMap((g) => g.tools);
