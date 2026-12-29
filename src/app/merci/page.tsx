import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: { absolute: 'Merci — Abdoulaye Patawala' },
  description: 'Votre message a bien été envoyé.',
  robots: 'noindex, nofollow',
};

export default function MerciPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[1200px] flex-col justify-center px-4 py-20 motion-safe:animate-slide-up md:px-8">
      <p className="label mb-8 flex gap-5">
        <span className="text-success">✓</span>
        <span>Message envoyé</span>
      </p>
      <h1 className="max-w-[14ch] text-[clamp(2.6rem,6.5vw,5rem)] font-semibold leading-[1] tracking-[-0.04em]">
        Merci pour votre message.
      </h1>
      <p className="mt-8 max-w-[40ch] text-lg text-ink-2 md:text-xl">
        Je vous réponds personnellement sous 24 h.
      </p>
      <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
        <Link href="/portfolio" className="btn-primary self-start">
          Voir les réalisations <span className="arrow" aria-hidden="true">→</span>
        </Link>
        <Link href="/" className="link-u self-start">Retour à l’accueil</Link>
      </div>
    </section>
  );
}
