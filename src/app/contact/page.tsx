import type { Metadata } from 'next'
import Image from 'next/image'
import ContactChooser from '@/components/molecules/ContactChooser'
import ContactForm from '@/components/molecules/ContactForm'
import { generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata(
  'Contacter un développeur web à Cotonou — Abdoulaye Patawala',
  'Choisissez un service ou une offre et écrivez à Abdoulaye Patawala, développeur web à Cotonou, au Bénin. Réponse personnelle sous 24 h.',
  '/contact'
)

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-24 pt-8 motion-safe:animate-slide-up md:px-8">
      {/* Les choix à gauche, ma main qui les désigne à droite ; sur téléphone, la photo passe dessous et pointe vers le haut. */}
      <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div>
          <p className="label mb-5 flex gap-5"><span className="text-accent">00</span><span>Contact · Cotonou, Bénin · à distance</span></p>
          <h1 className="text-[clamp(2.4rem,4.2vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            Comment puis-je vous aider&nbsp;?
          </h1>
          <p className="mb-9 mt-4 text-lg text-ink-2">Choisissez, puis écrivez-moi sur WhatsApp. Je réponds personnellement sous 24 h.</p>
          <ContactChooser />
        </div>
        <div className="lg:self-start lg:sticky lg:top-28">
          <div className="relative mx-auto aspect-square w-full max-w-[460px] border-b-2 border-ink">
            <Image src="/images/hero-pointing.png" alt="Abdoulaye Patawala désigne les services" fill sizes="460px" className="hidden object-contain object-bottom lg:block" />
            <Image src="/images/hero-mobile.png" alt="Abdoulaye Patawala désigne les services" fill sizes="(max-width: 500px) 100vw, 460px" className="object-contain object-bottom lg:hidden" />
          </div>
          <p className="label mt-3">Abdoulaye Patawala</p>
        </div>
      </div>

      <details className="mt-20 border-t border-ink">
        <summary className="cursor-pointer py-5 text-xl font-semibold">Je préfère écrire par formulaire, ou laisser un avis</summary>
        <div className="max-w-[640px] pb-6 pt-2">
          <ContactForm />
        </div>
      </details>
    </section>
  )
}
