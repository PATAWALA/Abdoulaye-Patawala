import React from 'react';
import Link from 'next/link';
import Sheet from './Sheet';
import { services } from '@/content/serviceList';

export default function Services() {
  return (
    <Sheet id="services" num="01" label="Services">
      <h2 className="mb-14 max-w-[16ch] text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
        Trois domaines, un seul interlocuteur.
      </h2>
      <ul className="border-t border-ink">
        {services.map((s, i) => (
          <li key={s.slug} className="border-b border-rule">
            <Link
              href={`/services/${s.slug}`}
              className="group relative grid gap-x-8 gap-y-2 py-7 transition-colors active:bg-paper-2 md:grid-cols-[80px_1fr_1.2fr_32px] md:items-baseline md:px-3 md:hover:bg-paper-2"
            >
              <span className="label text-accent">0{i + 1}</span>
              <span className="pr-10 md:pr-0">
                <span className="block text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent md:text-3xl">
                  {s.name}
                </span>
                <span className="label mt-2 block">{s.tags}</span>
              </span>
              <span className="max-w-[42ch] text-ink-2">{s.summary}</span>
              <span aria-hidden="true" className="absolute right-1 top-7 text-2xl text-accent transition-transform group-hover:translate-x-1 md:static md:text-xl md:text-ink md:group-hover:text-accent">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}
