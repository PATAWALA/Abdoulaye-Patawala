import React from 'react';

/** Les mots stratégiques mis en valeur en brique dans les textes courants. */
const KEYWORDS = ['Pack Démarrage', 'Pack Signature', 'Pack Architecte'];

const pattern = new RegExp(`(${KEYWORDS.join('|')})`, 'g');

/** Renvoie le texte, avec les mots stratégiques en brique et en gras. */
export function highlight(text: string): React.ReactNode[] {
  return text.split(pattern).map((part, i) =>
    KEYWORDS.includes(part) ? (
      <strong key={i} className="font-semibold text-accent">
        {part}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}
