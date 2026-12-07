import React from 'react';
import Link from 'next/link';
import Sheet from './Sheet';
import ToolLogo from './ToolLogo';
import { allTools, services } from '@/content/serviceList';

export default function Services() {
  return (
    <Sheet id="services" num="01" label="Services">
      <h2 className="mb-14 max-w-[20ch] text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
        Je peux vous aider de trois façons.
      </h2>

      {/* Les trois services, encadrés par un cadre arrondi */}
      <ul className="overflow-hidden rounded-ui border border-ink">
        {services.map((s, i) => (
          <li key={s.slug} className="border-b border-rule last:border-b-0">
            <Link
              href={`/services/${s.slug}`}
              className="group relative grid gap-x-8 gap-y-3 px-5 py-8 sm:px-6 transition-colors active:bg-paper-2 sm:grid-cols-[40px_1fr_1.2fr_32px] sm:items-baseline sm:px-8 sm:hover:bg-paper-2"
            >
              <span className="label text-accent">0{i + 1}</span>
              <span className="pr-10 sm:pr-0">
                <span className="block text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-3xl">
                  {s.name}
                </span>
                <span className="label mt-2 block">{s.tags}</span>
              </span>
              <span>
                <span className="block max-w-[42ch] text-ink-2">{s.summary}</span>
                <span aria-hidden="true" className="mt-4 flex flex-wrap items-center gap-3">
                  {allTools(s).slice(0, 6).map((t) => (
                    <ToolLogo key={t.name} tool={t} size={20} />
                  ))}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="absolute right-5 top-8 text-2xl text-accent transition-transform group-hover:translate-x-1 sm:static sm:text-xl sm:text-ink sm:group-hover:text-accent"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Link href="/services" className="link-u">Tous les services →</Link>
      </div>
    </Sheet>
  );
}
