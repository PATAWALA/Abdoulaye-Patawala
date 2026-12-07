'use client';

/** Remonte tout en haut de la page (position 0), et non au début du contenu sous l'en-tête. */
export default function BackToTop({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })}
    >
      Haut de page ↑
    </button>
  );
}
