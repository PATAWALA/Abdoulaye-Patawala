import React from 'react';
import Reveal from './Reveal';

/** Une « planche » : filet, numéro, nom de section. */
export default function Sheet({
  id,
  num,
  label,
  children,
}: {
  id?: string;
  num: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-rule py-20 md:py-32">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <Reveal>
        <p className="label mb-10 flex gap-5 md:mb-14">
          <span className="text-accent">{num}</span>
          <span>{label}</span>
        </p>
        {children}
        </Reveal>
      </div>
    </section>
  );
}
