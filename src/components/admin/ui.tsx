import React from 'react';

/** Styles communs de l'admin — mêmes jetons que le site (papier, encre, brique). */
export const field =
  'w-full rounded-ui border border-ink bg-paper px-4 py-3 text-ink placeholder:text-ink-2/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent';

export const btnOutline =
  'inline-flex items-center justify-center rounded-ui border border-ink bg-paper px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper disabled:opacity-50';

export const btnDanger =
  'inline-flex items-center justify-center rounded-ui border border-accent bg-paper px-4 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-white disabled:opacity-50';

export function PageHead({
  label,
  title,
  action,
}: {
  label: string;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-6">
      <div>
        <p className="label mb-2">{label}</p>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
      </div>
      {action}
    </header>
  );
}

export function Loading() {
  return (
    <div role="status" aria-label="Chargement" className="flex h-64 flex-col justify-center">
      <p className="label mb-4">Chargement</p>
      <div className="h-px w-full max-w-[240px] bg-rule">
        <div className="h-full w-1/3 animate-pulse bg-accent" />
      </div>
    </div>
  );
}

export function Badge({ children, tone = 'neutral' }: { children: React.ReactNode; tone?: 'neutral' | 'accent' | 'ink' }) {
  const tones = {
    neutral: 'border-rule text-ink-2',
    accent: 'border-accent text-accent',
    ink: 'border-ink bg-ink text-paper',
  };
  return (
    <span className={`inline-block rounded-ui border px-2 py-0.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] ${tones[tone]}`}>
      {children}
    </span>
  );
}
