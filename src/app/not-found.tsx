import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[1200px] flex-col justify-center px-4 py-20 motion-safe:animate-slide-up md:px-8">
      <p className="label mb-8 flex gap-5">
        <span className="text-accent">404</span>
        <span>Page introuvable</span>
      </p>
      <h1 className="max-w-[14ch] text-[clamp(2.6rem,6.5vw,5rem)] font-semibold leading-[1] tracking-[-0.04em]">
        Cette page n’existe pas.
      </h1>
      <p className="mt-8 max-w-[40ch] text-lg text-ink-2 md:text-xl">
        Elle a peut-être été déplacée.
      </p>
      <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
        <Link href="/" className="btn-primary self-start">
          Retour à l’accueil <span className="arrow" aria-hidden="true">→</span>
        </Link>
        <Link href="/contact" className="link-u self-start">Parler de mon projet</Link>
      </div>
    </section>
  );
}
