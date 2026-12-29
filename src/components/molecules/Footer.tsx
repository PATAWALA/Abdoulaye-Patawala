import React from 'react';
import Link from 'next/link';
import BackToTop from '@/components/atoms/BackToTop';
import Logo from '@/components/atoms/Logo';
import SocialIcon from '@/components/atoms/SocialIcon';

const services = [
  { href: '/services/sites', label: 'Sites & référencement' },
  { href: '/services/agents-ia', label: 'Agents IA' },
  { href: '/services/automatisation', label: 'Automatisation' },
  { href: '/services/formation', label: 'Formation' },
  { href: '/developpeur-web-cotonou', label: 'Développeur web à Cotonou' },
];

const pages = [
  { href: '/', label: 'Accueil' },
  { href: '/portfolio', label: 'Réalisations' },
  { href: '/offres', label: 'Tarifs' },
  { href: '/commencer', label: 'Par où commencer ?' },
  { href: '/contact', label: 'Contact' },
];

const socials = [
  { href: 'https://www.linkedin.com/in/abdoulaye-patawala-84b138381/', label: 'LinkedIn', icon: 'linkedin' },
  { href: 'https://github.com/PATAWALA', label: 'GitHub', icon: 'github' },
  { href: 'https://x.com/AbdoulayeP79682', label: 'X', icon: 'x' },
  { href: 'https://www.instagram.com/patawalaabdoulaye1900/', label: 'Instagram', icon: 'instagram' },
  { href: 'https://web.facebook.com/Patawala', label: 'Facebook', icon: 'facebook' },
];

const whatsapp =
  'https://wa.me/22962278090?text=Bonjour%20Abdoulaye%2C%20je%20souhaite%20discuter%20de%20mon%20projet.';

const facts = [
  { k: 'Activité', v: 'Architecte web & automatisation' },
  { k: 'Zone', v: 'Cotonou · à distance' },
  { k: 'Réponse', v: 'Sous 24 h' },
  { k: 'Suivi', v: '3 mois inclus' },
];

const link =
  'inline-block py-2 text-paper/75 underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:text-white hover:decoration-accent';
const head = 'mb-3 font-mono text-[0.78rem] uppercase tracking-[0.14em] text-paper/55';

const Footer: React.FC = () => (
  <footer className="bg-ink text-paper">
    <div className="mx-auto max-w-[1200px] px-4 pt-16 md:px-8 md:pt-24">
      {/* Identité + contact */}
      <div className="grid gap-12 border-b border-paper/20 pb-14 lg:grid-cols-[1.4fr_2fr] lg:gap-20">
        <div>
          <Link href="/" aria-label="Abdoulaye Patawala — accueil" className="inline-block">
            <Logo tone="paper" height={72} />
          </Link>
          <p className="mt-5 max-w-[34ch] text-paper/75">
            Développeur web à Cotonou, architecte en automatisation. Sites, agents IA et plateformes sur-mesure, avec un suivi de 3 mois inclus.
          </p>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-7"
          >
            Écrire sur WhatsApp <span className="arrow" aria-hidden="true">→</span>
          </a>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1.35fr]">
          <nav aria-label="Services">
            <p className={head}>Services</p>
            <ul>
              {services.map((l) => (
                <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Pages du site">
            <p className={head}>Site</p>
            <ul>
              {pages.map((l) => (
                <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 sm:col-span-1">
            <p className={head}>Réseaux</p>
            <ul className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="flex size-10 items-center justify-center rounded-ui border border-paper/30 text-paper/80 transition-colors hover:border-white hover:bg-white hover:text-ink"
                  >
                    <SocialIcon name={s.icon} size={20} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Cartouche : les faits essentiels, comme le bloc-titre d'un plan */}
      <dl className="grid grid-cols-2 border-b border-paper/20 sm:grid-cols-4">
        {facts.map((f, i) => (
          <div
            key={f.k}
            className={`border-paper/20 py-6 pr-4 ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b sm:border-b-0' : ''} ${
              i > 0 ? 'sm:border-r sm:pl-6' : ''
            } ${i === 3 ? 'sm:border-r-0' : ''} ${i % 2 === 1 ? 'pl-4 sm:pl-6' : ''}`}
          >
            <dt className={head.replace('mb-3 ', 'mb-1 ')}>{f.k}</dt>
            <dd className="text-paper">{f.v}</dd>
          </div>
        ))}
      </dl>

      {/* Mentions */}
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
        <p className="font-mono text-[0.78rem] uppercase tracking-[0.14em] text-paper/55">
          © {new Date().getFullYear()} Abdoulaye Patawala · Cotonou, Bénin
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 whitespace-nowrap">
          <Link href="/mentions-legales" className={link}>Mentions légales</Link>
          <BackToTop className={link} />
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
