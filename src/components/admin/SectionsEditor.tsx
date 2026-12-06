'use client';

import React from 'react';
import type { CaseSection } from '@/lib/case-study';
import { btnDanger, btnOutline, field } from './ui';

interface Props {
  sections: CaseSection[];
  onChange: (next: CaseSection[]) => void;
}

const suggestions = ['Le besoin', 'La solution', 'Le résultat'];

/** Éditeur d'étude de cas : des sections, chacune avec un titre et un texte simple. */
export default function SectionsEditor({ sections, onChange }: Props) {
  const update = (i: number, patch: Partial<CaseSection>) =>
    onChange(sections.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= sections.length) return;
    const next = [...sections];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  const remove = (i: number) => {
    const s = sections[i];
    if ((s.title.trim() || s.body.trim()) && !confirm('Supprimer cette section ?')) return;
    onChange(sections.filter((_, idx) => idx !== i));
  };

  const add = (title = '') => onChange([...sections, { title, body: '' }]);

  const unused = suggestions.filter((t) => !sections.some((s) => s.title.trim().toLowerCase() === t.toLowerCase()));

  return (
    <fieldset>
      <legend className="label mb-2">Étude de cas</legend>
      <p className="mb-4 text-sm text-ink-2">
        Chaque section devient un bloc numéroté sur la page du projet. Séparez les paragraphes par une ligne vide, commencez une ligne
        par « - » pour une puce, et entourez un mot de **deux étoiles** pour le mettre en gras.
      </p>

      <ol className="space-y-5">
        {sections.map((s, i) => (
          <li key={i} className="rounded-ui border border-ink bg-paper-2 p-4 md:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="label text-accent">Section 0{i + 1}</span>
              <div className="flex gap-2">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Monter la section" className={`${btnOutline} !px-3`}>
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => move(i, 1)}
                  disabled={i === sections.length - 1}
                  aria-label="Descendre la section"
                  className={`${btnOutline} !px-3`}
                >
                  ↓
                </button>
                <button type="button" onClick={() => remove(i)} className={btnDanger}>
                  Supprimer
                </button>
              </div>
            </div>

            <label htmlFor={`sec-title-${i}`} className="label mb-1.5 block">Titre</label>
            <input
              id={`sec-title-${i}`}
              value={s.title}
              onChange={(e) => update(i, { title: e.target.value })}
              placeholder="Par exemple : Le besoin"
              className={field}
            />

            <label htmlFor={`sec-body-${i}`} className="label mb-1.5 mt-4 block">
              {s.raw ? 'Contenu (HTML)' : 'Texte'}
            </label>
            <textarea
              id={`sec-body-${i}`}
              value={s.body}
              onChange={(e) => update(i, { body: e.target.value })}
              rows={s.raw ? 8 : 6}
              className={`${field} resize-y ${s.raw ? 'font-mono text-sm' : ''}`}
            />
            {s.raw && (
              <p className="mt-1.5 text-sm text-ink-2">
                Cette section contient du HTML avancé (liens, images…), gardé tel quel pour ne rien perdre.
              </p>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" onClick={() => add()} className={btnOutline}>
          + Ajouter une section
        </button>
        {unused.map((t) => (
          <button key={t} type="button" onClick={() => add(t)} className={`${btnOutline} !border-rule !text-ink-2`}>
            + {t}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
