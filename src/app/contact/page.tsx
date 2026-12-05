import type { Metadata } from 'next'
import ContactForm from '@/components/molecules/ContactForm'
import { generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata(
  'Contact — Abdoulaye Patawala',
  'Décrivez votre projet. Je réponds personnellement sous 24 h.',
  '/contact'
)

const whatsapp =
  'https://wa.me/22962278090?text=Bonjour%20Abdoulaye%2C%20je%20souhaite%20discuter%20de%20mon%20projet.'

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pb-24 pt-16 motion-safe:animate-slide-up md:px-8 md:pt-24">
      <p className="label mb-8 flex gap-5"><span className="text-accent">00</span><span>Contact</span></p>
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h1 className="max-w-[12ch] text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1] tracking-[-0.04em]">
            Parlons de votre projet.
          </h1>
          <p className="mt-6 max-w-[40ch] text-lg text-ink-2">Je réponds personnellement sous 24 h.</p>
          <div className="mt-10 border-t border-ink">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border-b border-rule py-5 hover:text-accent">
              <span className="font-semibold">Écrire sur WhatsApp</span>
              <span aria-hidden="true" className="text-xl text-accent transition-transform group-hover:translate-x-1">→</span>
            </a>
            <p className="border-b border-rule py-5"><span className="label mr-4">Lieu</span>Cotonou, Bénin · à distance</p>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
