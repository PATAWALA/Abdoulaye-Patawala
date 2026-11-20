'use client';

import React from 'react';
import Link from 'next/link';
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

const Offers: React.FC = () => {
  const { section, starter, custom } = offersContent;

  return (
    <section id="offres" className="py-16 md:py-24 px-4 md:px-16 relative bg-dark-900 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-14 md:mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-400 text-xs md:text-sm font-medium tracking-wide uppercase backdrop-blur-sm">
            {section.badge}
          </span>
          <h2 className="text-3xl md:text-5xl font-display text-white leading-tight">
            {section.title}
          </h2>
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto">
            {section.subtitle}
          </p>
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">

          {/* ── PACK DÉMARRAGE ── */}
          <article className="group relative flex flex-col p-6 md:p-8 rounded-3xl bg-dark-800 border border-dark-600 hover:border-dark-600/80 transition-all duration-300">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <span className="px-3 py-1 rounded-full bg-dark-700 text-gray-300 text-xs font-medium border border-dark-600">
                {starter.badge}
              </span>
            </div>

            <h3 className="text-xl md:text-2xl font-display text-white mb-1">{starter.title}</h3>
            <p className="text-gray-500 text-sm mb-6">{starter.subtitle}</p>

            {/* Prix */}
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-4xl md:text-5xl font-bold text-white tracking-tight">{starter.price}</span>
              <span className="text-base text-gray-400 font-medium">{starter.priceUnit}</span>
            </div>
            <p className="text-xs text-gray-500 mb-1">{starter.priceFcfa}</p>
            <p className="text-xs text-gray-600 mb-8">{starter.priceNote}</p>

            {/* Séparateur */}
            <div className="h-px bg-dark-700 mb-6" />

            {/* Features */}
            <p className="text-[10px] text-gray-500 tracking-widest uppercase font-semibold mb-3">Ce qui est inclus</p>
            <ul className="space-y-3 mb-8 flex-grow">
              {starter.features.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">{<CheckIcon />}{f}</li>
              ))}
            </ul>

            {/* Disclaimer */}
            <p className="text-[11px] text-gray-600 italic mb-6 px-3 py-2.5 rounded-lg bg-dark-900/60 border border-dark-700">
              {starter.disclaimer}
            </p>

            {/* CTA */}
            <a href={starter.whatsappUrl} target="_blank" rel="noopener noreferrer"
              className="mt-auto block w-full text-center px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 border border-dark-600 text-gray-300 hover:border-gold-500/50 hover:text-gold-400 hover:bg-gold-500/5">
              {starter.ctaLabel}
            </a>
          </article>

          {/* ── PACK SIGNATURE ── */}
          <article className="relative flex flex-col p-6 md:p-8 rounded-3xl bg-gradient-to-b from-dark-800 via-dark-800 to-dark-900 border-2 border-gold-500/80 shadow-[0_0_40px_-12px_rgba(212,175,55,0.3)] transition-all duration-300 lg:-translate-y-2">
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

            <h3 className="text-xl md:text-2xl font-display text-white mb-1">{custom.title}</h3>
            <p className="text-gray-400 text-sm mb-6">{custom.subtitle}</p>

            {/* Prix */}
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-sm text-gray-400">{custom.pricePrefix}</span>
              <span className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 bg-clip-text text-transparent tracking-tight">{custom.price}</span>
              <span className="text-base text-gold-400 font-medium">{custom.priceUnit}</span>
            </div>
            <p className="text-xs text-gray-500 mb-1">{custom.priceFcfa}</p>
            <p className="text-[11px] text-gray-500 leading-relaxed mb-8 px-3 py-2 rounded-lg bg-dark-900/50 border border-dark-700">
              {custom.priceNote}
            </p>

            {/* Séparateur */}
            <div className="h-px bg-gold-500/20 mb-6" />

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

            {/* CTA */}
            <a href={custom.whatsappUrl} target="_blank" rel="noopener noreferrer"
              className="mt-auto block w-full text-center px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 bg-gold-500 text-dark-900 hover:bg-gold-400 shadow-lg shadow-gold-500/20">
              {custom.ctaLabel}
            </a>
          </article>
        </div>

        {/* Lien vers la page complète */}
        <div className="text-center mt-10">
          <Link href="/offres" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gold-400 transition-colors group">
            <span>Voir le détail des offres</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Offers;
