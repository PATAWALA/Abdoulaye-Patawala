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
    name: 'Site internet',
    tags: 'Sur-mesure · Paiements · Google',
    summary: 'Votre site internet, bien référencé sur Google, qui accueille vos clients et vend.',
    metaTitle: 'Création de site internet à Cotonou, Bénin — Abdoulaye Patawala',
    metaDescription:
      'Sites et plateformes sur-mesure qui accueillent vos clients venus de TikTok, Google et Meta : paiement en ligne, sécurité, suivi et référencement. Développeur à Cotonou, à distance partout.',
    h1: 'Site internet, référencement et ventes.',
    lead: 'Pour les entreprises, cabinets et créateurs de contenu, à Cotonou, au Bénin et à distance.',
    intro:
      'Vos clients arrivent de TikTok, de Google, d’Instagram ou de Facebook : il leur faut un endroit clair où réserver, acheter, s’inscrire ou vous écrire. En tant qu’architecte, je m’adapte à votre situation et je conçois ce qui convient, de l’arrivée du visiteur jusqu’au paiement et au suivi.',
    forWho: [
      'Créateurs et marques qui s’adressent à une communauté',
      'Entreprises et cabinets qui reçoivent des clients en ligne',
      'Indépendants qui veulent un endroit à eux pour vendre ou accueillir',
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
      'Un site sur-mesure, pensé pour votre situation',
      'Paiement en ligne, avec les moyens adaptés à vos clients',
      'Pensé pour le téléphone, où arrivent vos visiteurs',
      'Sécurisé : paiements, données et accès',
      'Visible sur Google et dans les moteurs IA (SEO et GEO)',
      'WhatsApp connecté et espace pour modifier vos contenus',
    ],
    faq: [
      {
        q: 'Mes clients viennent de TikTok ou d’Instagram : est-ce adapté ?',
        a: 'Oui. Le site est pensé pour recevoir les visiteurs qui arrivent de vos publications, de vos publicités ou de Google, et les amener à agir.',
      },
      {
        q: 'Pouvez-vous gérer les paiements ?',
        a: 'Oui. J’ai déjà intégré plusieurs moyens de paiement en ligne sur mes projets, et je choisis ceux qui conviennent à vos clients.',
      },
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
        a: 'Oui. Je suis basé à Cotonou, au Bénin, et je travaille à distance avec des clients en Afrique francophone et ailleurs.',
      },
    ],
  },
  {
    slug: 'agents-ia',
    name: 'Agents IA',
    tags: 'Agents autonomes · WhatsApp · n8n',
    summary: 'Des assistants qui répondent à vos clients, d’où qu’ils viennent.',
    metaTitle: 'Agent IA pour entreprise — Abdoulaye Patawala',
    metaDescription:
      'Conception d’agents IA autonomes qui répondent à vos clients venus de TikTok, Meta ou WhatsApp, qualifient les demandes, prennent des rendez-vous et relancent.',
    h1: 'Agents IA qui répondent à vos clients.',
    lead: 'Conçu après avoir étudié votre activité, et toujours sous votre contrôle.',
    intro:
      'Les messages arrivent de TikTok, d’Instagram, de Facebook ou de WhatsApp, à toute heure. Un agent IA répond, trie, propose un rendez-vous et relance, puis vous transmet l’essentiel. Je le conçois après avoir étudié votre activité, avec des règles claires que nous définissons ensemble.',
    forWho: [
      'Créateurs et entreprises qui reçoivent beaucoup de messages',
      'Équipes qui répondent aux clients sur WhatsApp et les réseaux',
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
      'Répond aux messages de vos réseaux, de votre site et de WhatsApp',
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
    summary: 'Contacts, commandes et demandes de vos publicités, enregistrés et suivis sans intervention.',
    metaTitle: 'Automatisation des processus (n8n, API) — Abdoulaye Patawala',
    metaDescription:
      'Automatisation de vos tâches répétitives : demandes de TikTok, Meta et Google centralisées, tri automatique, connexion de vos outils et tableaux de bord sur-mesure.',
    h1: 'Automatisation de vos tâches et de votre suivi client.',
    lead: 'Vos outils connectés entre eux, et une vue claire de votre activité.',
    intro:
      'Automatiser, c’est faire s’enchaîner vos outils sans intervention : une demande reçue depuis une publicité, un message ou un formulaire est enregistrée, triée et suivie automatiquement. Vous gagnez du temps, et vous voyez tout dans un tableau de bord clair.',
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
      'Demandes de TikTok, Meta et Google centralisées au même endroit',
      'Vos outils reliés : formulaires, WhatsApp, tableurs, CRM',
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
        q: 'Combien coûte une automatisation ?',
        a: 'Cela dépend de l’enjeu. Elle relève du Pack Architecte : après une étude de votre besoin, je vous remets un devis.',
      },
      suivi,
    ],
  },
  {
    slug: 'formation',
    name: 'Formation',
    tags: 'Claude Code · Outils d’IA · Autonomie',
    summary: 'Apprenez à utiliser les outils d’IA au quotidien, pour devenir autonome.',
    metaTitle: 'Formation IA et Claude Code — Cotonou, Bénin — Abdoulaye Patawala',
    metaDescription:
      'Formation à Claude Code et aux outils d’IA avec un développeur web de Cotonou. Pour entrepreneurs, indépendants, étudiants et équipes, au Bénin et en Afrique francophone, à distance.',
    h1: 'Apprenez à travailler avec les outils d’IA.',
    lead: 'Claude Code et les autres outils, utilisés dans votre quotidien, sans dépendre de personne.',
    intro:
      'Vous voulez utiliser l’IA pour avancer plus vite, mais vous ne savez pas par où commencer. Je vous accompagne pour prendre en main les outils sur vos vrais besoins : savoir quoi demander, vérifier le résultat et en faire une habitude. L’objectif : que vous soyez autonome.',
    forWho: [
      'Entrepreneurs et indépendants qui veulent gagner du temps',
      'Étudiants et débutants qui veulent se lancer dans la tech',
      'Équipes qui veulent devenir autonomes avec l’IA',
    ],
    toolGroups: [
      {
        label: 'Outils d’IA',
        tools: [
          { name: 'Claude', logo: 'claude' },
          { name: 'OpenAI', logo: 'openai' },
          { name: 'Gemini', logo: 'googlegemini' },
        ],
      },
      { label: 'Automatisation', tools: [{ name: 'n8n', logo: 'n8n' }] },
    ],
    toolsNote:
      'Les outils changent vite. Je vous montre ceux qui servent vraiment, et surtout la façon de les utiliser : elle reste valable quand les outils évoluent.',
    example: {
      label: 'La méthode',
      title: 'Sur vos vrais besoins.',
      text: 'Pas d’exercices théoriques : on part d’une tâche que vous avez réellement à faire. Vous formulez la demande, vous vérifiez le résultat, puis vous en faites une habitude.',
    },
    delivers: [
      'Prise en main de Claude Code et des outils d’IA sur vos vrais besoins',
      'Savoir formuler une demande et vérifier le résultat',
      'Vos tâches répétitives automatisées, étape par étape',
      'Une méthode pour rester autonome ensuite',
    ],
    faq: [
      {
        q: 'Faut-il savoir programmer ?',
        a: 'Non. On part de votre niveau et de ce que vous voulez accomplir.',
      },
      {
        q: 'Quels outils allons-nous utiliser ?',
        a: 'Ceux qui répondent à votre besoin : Claude Code, Claude, ChatGPT, Gemini, n8n… Les outils évoluent vite, et je vous montre ceux qui comptent vraiment.',
      },
      {
        q: 'Combien coûte l’accompagnement ?',
        a: 'Je n’ai pas de formule fixe : décrivez-moi votre besoin et nous échangeons pour voir ce qui vous convient.',
      },
      {
        q: 'Travaillez-vous à distance ?',
        a: 'Oui. Je suis basé à Cotonou, au Bénin, et j’accompagne à distance, au Bénin comme ailleurs en Afrique francophone.',
      },
      {
        q: 'À qui s’adresse la formation ?',
        a: 'Aux entrepreneurs, indépendants, étudiants, débutants et équipes qui veulent devenir autonomes avec les outils d’IA.',
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Tous les outils d'un service, sans doublon. */
export const allTools = (s: ServiceItem): Tool[] => s.toolGroups.flatMap((g) => g.tools);
