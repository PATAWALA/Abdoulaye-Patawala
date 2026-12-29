import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Mentions légales — Abdoulaye Patawala' },
  description: 'Mentions légales du site Abdoulaye Patawala.',
  robots: 'noindex, follow',
  alternates: { canonical: '/mentions-legales' },
};

const sections = [
  {
    title: 'Éditeur du site',
    body: (
      <>
        <p>Abdoulaye Patawala</p>
        <p>Développeur web — Architecte Web &amp; Automatisation</p>
        <p>Cotonou, Bénin</p>
        <p>Tél. / WhatsApp : +229 01 62 27 80 90</p>
      </>
    ),
  },
  {
    title: 'Hébergement',
    body: (
      <>
        <p>Vercel Inc.</p>
        <p>340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis</p>
        <p>vercel.com</p>
      </>
    ),
  },
  {
    title: 'Propriété intellectuelle',
    body: (
      <p>
        L’ensemble du contenu de ce site (textes, images, code, logo) est la propriété d’Abdoulaye Patawala, sauf mention
        contraire. Toute reproduction, même partielle, est interdite sans autorisation préalable.
      </p>
    ),
  },
  {
    title: 'Données personnelles',
    body: (
      <p>
        Les informations envoyées via le formulaire de contact servent uniquement à vous répondre. Elles ne sont ni
        vendues, ni cédées à des tiers. Vous pouvez demander l’accès, la correction ou la suppression de vos données en
        me contactant par WhatsApp ou via le formulaire de contact.
      </p>
    ),
  },
  {
    title: 'Cookies',
    body: (
      <p>
        Ce site utilise uniquement des cookies techniques nécessaires à son fonctionnement (connexion à l’espace
        d’administration). Aucun cookie publicitaire ni de suivi n’est utilisé.
      </p>
    ),
  },
  {
    title: 'Responsabilité',
    body: (
      <p>
        Je m’efforce de maintenir les informations de ce site à jour, sans pouvoir garantir leur exhaustivité. Les liens
        externes sont fournis à titre indicatif.
      </p>
    ),
  },
];

export default function MentionsLegalesPage() {
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-4 pb-12 pt-14 motion-safe:animate-slide-up md:px-8 md:pb-16 md:pt-24">
        <p className="label mb-8 flex gap-5">
          <span className="text-accent">00</span>
          <span>Informations légales</span>
        </p>
        <h1 className="max-w-[14ch] text-[clamp(2.6rem,6.5vw,5rem)] font-semibold leading-[1] tracking-[-0.04em]">
          Mentions légales.
        </h1>
      </section>

      <section className="pb-20 md:pb-28">
        {sections.map((s, i) => (
          <div key={s.title} className="border-t border-rule py-8 md:py-10">
            <div className="mx-auto grid max-w-[1200px] gap-4 px-4 sm:grid-cols-[1fr_2fr] md:gap-10 md:px-8">
              <h2 className="label flex gap-5 self-start">
                <span className="text-accent">0{i + 1}</span>
                <span className="text-ink">{s.title}</span>
              </h2>
              <div className="max-w-[60ch] space-y-1 text-ink-2">{s.body}</div>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
