'use client';

import { offersContent } from '@/content/offers';

const CheckIcon = () => (
  <svg className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

const PlusIcon = () => (
  <svg className="w-4 h-4 text-gray-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m6-6H6" />
  </svg>
);

const guarantees = [
  { icon: '🔒', text: 'Paiement sécurisé' },
  { icon: '🤝', text: 'Sans engagement caché' },
  { icon: '⚡', text: 'Réponse sous 24h' },
];

export default function OffresContent() {
  const { section, starter, custom } = offersContent;

  return (
    <section className="relative pt-28 pb-24 px-4 md:px-8 overflow-hidden">
      {/* Halos */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-6">
          <span className="inline-block px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-400 text-xs md:text-sm font-medium tracking-wide uppercase backdrop-blur-sm mb-6">
            {section.badge}
          </span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-display text-white leading-tight">
            {section.title}
          </h1>
        </div>
        <p className="text-center text-base md:text-lg text-gray-400 max-w-2xl mx-auto mb-8">
          {section.subtitle}
        </p>

        {/* Garanties */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-14">
          {guarantees.map((g) => (
            <div key={g.text} className="flex items-center gap-2 text-sm text-gray-400">
              <span>{g.icon}</span>
              <span>{g.text}</span>
            </div>
          ))}
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">

          {/* ── PACK DÉMARRAGE ── */}
          <article className="group relative flex flex-col p-7 md:p-9 rounded-3xl bg-dark-800 border border-dark-600 hover:border-dark-600/80 transition-all duration-300">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <span className="px-3 py-1 rounded-full bg-dark-700 text-gray-300 text-xs font-medium border border-dark-600">
                {starter.badge}
              </span>
            </div>

            <h2 className="text-xl md:text-2xl font-display text-white mb-1">{starter.title}</h2>
            <p className="text-gray-500 text-sm mb-6">{starter.subtitle}</p>

            {/* Prix */}
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-5xl md:text-6xl font-bold text-white tracking-tight">{starter.price}</span>
              <span className="text-lg text-gray-400 font-medium">{starter.priceUnit}</span>
            </div>
            <p className="text-xs text-gray-500 mb-1">{starter.priceFcfa}</p>
            <p className="text-xs text-gray-600 mb-8">{starter.priceNote}</p>

            {/* Séparateur */}
            <div className="h-px bg-dark-700 mb-6" />

            {/* Idéal pour */}
            <div className="mb-6 p-3 rounded-xl bg-dark-900/50 border border-dark-700">
              <p className="text-[10px] text-gray-400 tracking-widest uppercase font-semibold mb-1">Idéal pour</p>
              <p className="text-xs text-gray-500">Les professionnels qui veulent tester leur présence en ligne rapidement, sans investissement lourd.</p>
            </div>

            {/* Features */}
            <p className="text-[10px] text-gray-500 tracking-widest uppercase font-semibold mb-3">Ce qui est inclus</p>
            <ul className="space-y-3 mb-8 flex-grow">
              {starter.features.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300 text-sm"><CheckIcon />{f}</li>
              ))}
            </ul>

            {/* Disclaimer */}
            <p className="text-[11px] text-gray-600 italic mb-6 px-3 py-2.5 rounded-lg bg-dark-900/60 border border-dark-700">
              {starter.disclaimer}
            </p>

            {/* CTA */}
            <a href={starter.whatsappUrl} target="_blank" rel="noopener noreferrer"
              className="mt-auto block w-full text-center px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 border border-dark-600 text-gray-300 hover:border-gold-500/50 hover:text-gold-400 hover:bg-gold-500/5">
              {starter.ctaLabel}
            </a>
          </article>

          {/* ── PACK SIGNATURE ── */}
          <article className="relative flex flex-col p-7 md:p-9 rounded-3xl bg-gradient-to-b from-dark-800 via-dark-800 to-dark-900 border-2 border-gold-500/80 shadow-[0_0_40px_-12px_rgba(212,175,55,0.3)] transition-all duration-300 lg:-translate-y-2">
            {/* Badge Recommandé */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 text-dark-900 text-[11px] font-bold uppercase tracking-wider shadow-lg ring-2 ring-dark-900">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {custom.recommendedBadge}
              </span>
            </div>

            {/* Header */}
            <div className="flex items-center gap-2 mt-4 mb-6">
              <span className="px-3 py-1 rounded-full bg-gold-500/10 text-gold-400 text-xs font-medium border border-gold-500/20">
                {custom.badge}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-gold-500/20 text-gold-400 text-[10px] font-bold border border-gold-500/30 tracking-wider">
                PRO
              </span>
            </div>

            <h2 className="text-xl md:text-2xl font-display text-white mb-1">{custom.title}</h2>
            <p className="text-gray-400 text-sm mb-6">{custom.subtitle}</p>

            {/* Prix */}
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-sm text-gray-400">{custom.pricePrefix}</span>
              <span className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 bg-clip-text text-transparent tracking-tight">{custom.price}</span>
              <span className="text-lg text-gold-400 font-medium">{custom.priceUnit}</span>
            </div>
            <p className="text-xs text-gray-500 mb-1">{custom.priceFcfa}</p>
            <p className="text-[11px] text-gray-500 leading-relaxed mb-8 px-3 py-2.5 rounded-lg bg-dark-900/50 border border-dark-700">
              {custom.priceNote}
            </p>

            {/* Séparateur */}
            <div className="h-px bg-gold-500/20 mb-6" />

            {/* Idéal pour */}
            <div className="mb-6 p-3 rounded-xl bg-gold-500/5 border border-gold-500/10">
              <p className="text-[10px] text-gold-400 tracking-widest uppercase font-semibold mb-1">Idéal pour</p>
              <p className="text-xs text-gray-400">Les entreprises, cabinets et institutions qui veulent un site professionnel conçu sur-mesure, avec la possibilité d&apos;ajouter de l&apos;automatisation selon leurs besoins.</p>
            </div>

            {/* Features base */}
            <p className="text-[10px] text-gold-400 tracking-widest uppercase font-semibold mb-3">Inclus dès 230 €</p>
            <ul className="space-y-3 mb-6">
              {custom.baseFeatures.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-200 text-sm"><CheckIcon />{f}</li>
              ))}
            </ul>

            {/* Features avancées */}
            <p className="text-[10px] text-gray-500 tracking-widest uppercase font-semibold mb-3">Disponibles sur devis</p>
            <ul className="space-y-3 mb-8 flex-grow">
              {custom.advancedFeatures.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-500 text-sm"><PlusIcon />{f}</li>
              ))}
            </ul>

            {/* Trust signal */}
            <div className="flex items-center gap-2 text-[11px] text-gray-500 mb-6 px-3 py-2 rounded-lg bg-dark-900/30 border border-dark-700">
              <svg className="w-4 h-4 text-gold-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>Devis transparent · Aucun frais caché · Accompagnement 3 mois inclus</span>
            </div>

            {/* CTA */}
            <a href={custom.whatsappUrl} target="_blank" rel="noopener noreferrer"
              className="mt-auto block w-full text-center px-6 py-4 rounded-xl font-semibold text-sm transition-all duration-300 bg-gold-500 text-dark-900 hover:bg-gold-400 shadow-lg shadow-gold-500/20">
              {custom.ctaLabel}
            </a>
          </article>
        </div>

        {/* Comparaison */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h3 className="text-center text-[10px] text-gold-400 tracking-[0.3em] uppercase font-semibold mb-8">
            Ce qui distingue le Pack Signature
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: 'Design unique', desc: 'Pas de template. Votre identité, vos couleurs, vos photos — un site qui vous ressemble.' },
              { title: 'Évolutif sur devis', desc: 'Automatisation, agents IA, espace client — le tarif s\'adapte à vos besoins réels.' },
              { title: 'Accompagnement 3 mois', desc: 'Support technique inclus après livraison. Vous n\'êtes jamais seul face à l\'outil.' },
            ].map((item) => (
              <div key={item.title} className="p-5 rounded-2xl bg-dark-800 border border-dark-700">
                <p className="text-white text-sm font-semibold mb-2">{item.title}</p>
                <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA final */}
        <div className="mt-20 max-w-2xl mx-auto text-center p-10 md:p-12 rounded-3xl bg-gradient-to-b from-dark-800 to-dark-900 border border-dark-600 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 via-transparent to-transparent pointer-events-none" />
          <div className="relative">
            <p className="text-xl md:text-2xl font-display text-white mb-3">
              Vous hésitez entre les deux formules ?
            </p>
            <p className="text-gray-400 text-sm mb-8">
              Discutons-en ensemble. Je vous aide à choisir l&apos;offre adaptée à votre situation et votre budget.
            </p>
            <a
              href="https://wa.me/22962278090?text=Bonjour%20Abdoulaye%2C%20je%20souhaite%20discuter%20de%20vos%20offres."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gold-500 text-dark-900 rounded-xl font-semibold text-sm hover:bg-gold-400 transition-all duration-300 shadow-lg shadow-gold-500/10"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span>Discuter sur WhatsApp</span>
            </a>
            <p className="text-gray-600 text-xs mt-5">Réponse sous 24h · Sans engagement</p>
          </div>
        </div>
      </div>
    </section>
  );
}
