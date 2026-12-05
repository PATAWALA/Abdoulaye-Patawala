import React from 'react';
import Link from 'next/link';

const whatsapp =
  'https://wa.me/22962278090?text=Bonjour%20Abdoulaye%2C%20je%20souhaite%20discuter%20de%20mon%20projet.';

export default function Closing() {
  return (
    <section className="border-t border-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <h2 className="max-w-[14ch] text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em]">
          Un projet en tête ?
        </h2>
        <p className="mt-6 max-w-[40ch] text-lg text-ink-2">Je réponds personnellement sous 24 h.</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Link href="/contact" className="btn-primary">
            Parler de mon projet <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link-u">
            Ou écrire sur WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
