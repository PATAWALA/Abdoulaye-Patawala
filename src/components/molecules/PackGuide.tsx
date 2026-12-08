'use client';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { offres } from '@/content/offres';
import { GUIDE_STORAGE_KEY } from '@/lib/guide';

type PackId = 'demarrage' | 'signature' | 'architecte' | 'parlons';

interface Question {
  title: string;
  recap: string;
  options: string[];
}

const questions: Question[] = [
  {
    title: 'Que voulez-vous ?',
    recap: 'Besoin',
    options: [
      'Un site pour présenter mon activité',
      'Tester mon idée ou mon marché en ligne',
      'Une plateforme : réservation, paiement, espace client',
      'Répondre automatiquement à mes clients (WhatsApp, agent IA)',
      'Automatiser mon suivi et mes tâches répétitives',
      'Je ne sais pas encore',
    ],
  },
  {
    title: 'Où en êtes-vous ?',
    recap: 'Situation',
    options: [
      'Je pars de zéro',
      'J’ai un site, mais il ne convient plus',
      'J’ai une activité qui tourne, il me faut un outil sur-mesure',
    ],
  },
  {
    title: 'D’où viennent vos clients aujourd’hui ?',
    recap: 'Clients',
    options: [
      'TikTok, Facebook, Instagram',
      'Google',
      'Le bouche-à-oreille ou WhatsApp',
      'Je n’ai pas encore de clients en ligne',
    ],
  },
  {
    title: 'Quand voulez-vous démarrer ?',
    recap: 'Démarrage',
    options: ['Dès que possible', 'Dans le mois', 'Je me renseigne'],
  },
];

/** Règle de recommandation : aucune question n'est un piège, tout est lisible ici. */
function recommend(a: number[]): PackId {
  const [what, where] = a;
  if (what === 5) return 'parlons'; // « Je ne sais pas encore »
  if (what >= 2 && what <= 4) return 'architecte'; // plateforme, réponses automatiques, automatisation
  if (where === 2) return 'architecte'; // activité en cours, outil sur-mesure
  if (what === 1) return 'demarrage'; // tester son marché
  if (what === 0 && where === 0 && a[2] === 3) return 'demarrage'; // site, de zéro, pas encore de clients en ligne
  return 'signature';
}

const why: Record<PackId, string> = {
  demarrage:
    'Vous partez de zéro, ou vous voulez tester votre marché. Un site simple, déjà connecté à WhatsApp, pour commencer sans risque.',
  signature:
    'Votre activité tourne, et un site à votre image vous aide à convaincre. Vous recevez un site de 5 pages, un espace pour modifier vos contenus, et une étude de vos besoins.',
  architecte:
    'Votre besoin demande une vraie étude : plateforme, automatisation ou agent IA. Je commence par comprendre votre problème, puis je construis la solution adaptée.',
  parlons:
    'Vous ne savez pas encore, et c’est normal. Parlons-en : je vous aide à trouver le bon point de départ, sans engagement.',
};

const packLabel: Record<PackId, string> = {
  demarrage: 'Pack Démarrage',
  signature: 'Pack Signature',
  architecte: 'Pack Architecte',
  parlons: 'Parlons-en',
};

/** Progression gardée dans le navigateur (onglet), pour pouvoir reprendre le guide depuis une autre page. */
const saveProgress = (answers: number[]) => {
  try {
    if (answers.length === 0) window.sessionStorage.removeItem(GUIDE_STORAGE_KEY);
    else window.sessionStorage.setItem(GUIDE_STORAGE_KEY, JSON.stringify(answers));
    window.dispatchEvent(new Event('guide-progress'));
  } catch {
    /* sans stockage, le guide fonctionne quand même */
  }
};

const field =
  'w-full rounded-ui border border-ink bg-paper px-4 py-3.5 text-ink placeholder:text-ink-2/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent';

const PackGuide: React.FC<{ aside?: React.ReactNode }> = ({ aside }) => {
  const [answers, setAnswers] = useState<number[]>([]);
  const [contact, setContact] = useState({ name: '', email: '', website: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'sent'>('idle');
  const [picked, setPicked] = useState<number | null>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const step = answers.length; // 0..3 = questions, 4 = résultat
  const done = step >= questions.length;
  const pack = done ? recommend(answers) : null;
  const offre = pack && pack !== 'parlons' ? offres.find((o) => o.id === pack) : null;

  // Reprise : on relit la progression gardée dans l'onglet
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(GUIDE_STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (
        Array.isArray(saved) &&
        saved.length <= questions.length &&
        saved.every((v, i) => Number.isInteger(v) && v >= 0 && v < questions[i].options.length)
      ) {
        setAnswers(saved);
      }
    } catch {
      /* rien à reprendre */
    }
  }, []);

  // À chaque étape, on ramène le haut du guide à l'écran (utile sur mobile)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [step, status]);

  // Passage automatique à la question suivante, après un instant très court (sans délai si l'animation est réduite).
  // Chaque étape ajoute une entrée à l'historique : le bouton « retour » du navigateur revient à la question précédente.
  const choose = useCallback(
    (i: number) => {
      if (picked !== null || done) return;
      setPicked(i);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      timer.current = setTimeout(() => {
        const next = [...answers.slice(0, step), i];
        setAnswers(next);
        saveProgress(next);
        setPicked(null);
        try {
          window.history.pushState({ ...window.history.state, guide: step + 1 }, '');
        } catch {
          /* l'historique est un confort, pas une obligation */
        }
      }, reduce ? 0 : 220);
    },
    [answers, done, picked, step]
  );
  const back = () => window.history.back();

  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const n = typeof e.state?.guide === 'number' ? e.state.guide : 0;
      setAnswers((a) => {
        const next = a.slice(0, n);
        saveProgress(next);
        return next;
      });
      setStatus('idle');
      setPicked(null);
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  // Raccourci clavier : taper 1, 2, 3… choisit la réponse correspondante
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const n = Number(e.key);
      if (Number.isInteger(n) && n >= 1 && n <= questions[step].options.length) choose(n - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [choose, done, step]);

  const restart = () => {
    setAnswers([]);
    setStatus('idle');
    setPicked(null);
    saveProgress([]);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pack) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'diagnostic',
          name: contact.name,
          email: contact.email,
          website: contact.website,
          pack: packLabel[pack],
          answers: questions.map((q, i) => ({ q: q.title, a: q.options[answers[i]] })),
        }),
      });
      if (!res.ok) throw new Error('send failed');
      setStatus('sent');
      saveProgress([]); // la demande est envoyée : plus rien à reprendre
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const waText = pack
    ? `Bonjour Abdoulaye, j’ai fait le guide « Par où commencer ? » et il m’oriente vers : ${packLabel[pack]}. Pouvons-nous en discuter ?`
    : '';
  const waHref = `https://wa.me/22962278090?text=${encodeURIComponent(waText)}`;

  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-16">
      {/* Colonne de gauche : titre + cartouche de projet qui se remplit (ordinateur) */}
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          {aside}

          <dl aria-label="Votre fiche projet" className="mt-12 hidden border-t border-ink lg:block">
            {questions.map((q, i) => {
              const value = answers[i] !== undefined ? q.options[answers[i]] : null;
              const current = i === step && !done;
              return (
                <div key={q.recap} className="grid grid-cols-[88px_1fr] gap-4 border-b border-rule py-3.5">
                  <dt className={`label ${current ? '!text-accent' : ''}`}>{q.recap}</dt>
                  <dd className={`text-[0.95rem] leading-snug ${value ? 'text-ink motion-safe:animate-slide-up' : 'text-ink-2/50'}`}>
                    {value ?? (current ? 'En cours…' : '—')}
                  </dd>
                </div>
              );
            })}
            <div className="grid grid-cols-[88px_1fr] items-center gap-4 border-b border-ink py-4">
              <dt className="label">Pack</dt>
              <dd className="flex flex-wrap items-center gap-3">
                {pack ? (
                  <>
                    <span className="text-lg font-semibold">{packLabel[pack]}</span>
                    <span className="-rotate-3 rounded-sm border-2 border-accent px-2 py-0.5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-accent">
                      Recommandé
                    </span>
                  </>
                ) : (
                  <span className="text-ink-2/50">À la fin des questions</span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Colonne de droite : la question, puis le résultat */}
      <div ref={topRef} className="mt-12 scroll-mt-28 lg:col-span-7 lg:mt-0">
        <div
          role="progressbar"
          aria-label="Progression du guide"
          aria-valuemin={0}
          aria-valuemax={questions.length}
          aria-valuenow={Math.min(step, questions.length)}
          className="mb-8 grid grid-cols-4 gap-1.5"
        >
          {questions.map((q, i) => (
            <span
              key={q.title}
              className={`h-1 rounded-full transition-colors duration-300 ${i < step || (i === step && !done) ? 'bg-accent' : 'bg-ink/15'}`}
            />
          ))}
        </div>

        {/* Mobile et tablette : résumé compact de ce qui a été répondu */}
        {step > 0 && (
          <ul aria-label="Vos réponses" className="mb-8 flex flex-wrap gap-2 lg:hidden">
            {answers.map((a, i) => (
              <li key={questions[i].recap} className="max-w-full truncate rounded-ui border border-rule px-3 py-1.5 text-sm text-ink-2">
                {questions[i].options[a]}
              </li>
            ))}
          </ul>
        )}

        {!done && (
          <div key={step} className="motion-safe:animate-slide-up">
            <p className="label mb-5 flex gap-4">
              <span className="text-accent">Question {step + 1} sur {questions.length}</span>
            </p>
            <h2 className="max-w-[24ch] text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              {questions[step].title}
            </h2>
            <div role="radiogroup" aria-label={questions[step].title} className="mt-8 grid gap-3">
              {questions[step].options.map((o, i) => (
                <button
                  key={o}
                  type="button"
                  role="radio"
                  aria-checked={picked === i}
                  onClick={() => choose(i)}
                  className={`flex min-h-14 items-center gap-4 rounded-ui border px-5 py-4 text-left text-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                    picked === i ? 'border-accent bg-accent text-white' : 'border-ink hover:border-accent hover:text-accent'
                  }`}
                >
                  <span aria-hidden="true" className={`hidden font-mono text-sm lg:inline ${picked === i ? 'text-white' : 'text-accent'}`}>
                    {i + 1}
                  </span>
                  <span>{o}</span>
                </button>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
              {step > 0 && (
                <button type="button" onClick={back} className="link-u">
                  ← Question précédente
                </button>
              )}
              <span className="hidden text-sm text-ink-2 lg:inline">Astuce : tapez 1, 2, 3… au clavier.</span>
            </div>
          </div>
        )}

        {done && pack && status !== 'sent' && (
          <div className="motion-safe:animate-slide-up">
            <p className="label mb-5 flex gap-4">
              <span className="text-accent">Résultat</span>
              <span>Ma recommandation</span>
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-accent md:text-5xl">
              {packLabel[pack]}
            </h2>
            {offre && (
              <p className="mt-3 text-xl font-semibold">
                {offre.price}
                <span className="ml-3 text-base font-normal text-ink-2">{offre.priceNote}</span>
              </p>
            )}
            <p className="mt-5 max-w-[56ch] text-lg text-ink-2">{why[pack]}</p>
            {offre && (
              <ul className="mt-6 max-w-[56ch] border-t border-ink">
                {offre.receives.map((r) => (
                  <li key={r} className="flex gap-4 border-b border-rule py-3">
                    <span aria-hidden="true" className="text-accent">→</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            )}

            <form onSubmit={onSubmit} className="mt-10 max-w-xl space-y-5 border-t border-ink pt-8">
              <p className="text-lg font-semibold">Recevoir les détails par WhatsApp ou par e-mail</p>
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="guide-website">Ne pas remplir</label>
                <input
                  id="guide-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={contact.website}
                  onChange={(e) => setContact((c) => ({ ...c, website: e.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="guide-name" className="label mb-2 block">Votre nom</label>
                <input
                  id="guide-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={contact.name}
                  onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))}
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="guide-email" className="label mb-2 block">E-mail ou numéro WhatsApp</label>
                <input
                  id="guide-email"
                  type="text"
                  required
                  autoComplete="email"
                  value={contact.email}
                  onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
                  className={field}
                />
              </div>
              {status === 'error' && (
                <p role="alert" className="border-l-2 border-accent pl-4 text-sm text-accent">
                  L’envoi a échoué. Vérifiez votre connexion et réessayez, ou écrivez-moi sur WhatsApp.
                </p>
              )}
              <p className="text-sm text-ink-2">
                Vos réponses servent uniquement à vous répondre. Pas de newsletter, pas de revente.
              </p>
              <button type="submit" disabled={status === 'loading'} className="btn-primary justify-center py-4 disabled:opacity-60">
                {status === 'loading' ? 'Envoi en cours…' : <>Recevoir les détails <span className="arrow" aria-hidden="true">→</span></>}
              </button>
            </form>

            <button type="button" onClick={restart} className="link-u mt-8">
              Recommencer le guide
            </button>
          </div>
        )}

        {done && status === 'sent' && (
          <div role="status" className="rounded-ui border border-success bg-success-bg p-8 motion-safe:animate-slide-up">
            <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-ui bg-success text-2xl text-white">✓</span>
            <p className="label mt-8 !text-success">Demande envoyée</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Merci, je vous réponds sous 24 h.
            </h2>
            <p className="mt-4 max-w-[44ch] text-ink-2">
              Je reviens vers vous avec les détails du {pack ? packLabel[pack] : 'pack'}.
            </p>
            <div className="mt-8 border-t border-success/30 pt-6">
              <p className="font-semibold">Besoin d’une réponse plus rapide ?</p>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4">
                Écrire sur WhatsApp <span className="arrow" aria-hidden="true">→</span>
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <a href="/portfolio" className="link-u">Voir mes réalisations</a>
              <a href="/offres" className="link-u">Voir les trois packs</a>
              <button type="button" onClick={restart} className="link-u">Refaire le guide</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PackGuide;
