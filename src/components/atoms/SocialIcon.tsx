import React from 'react';

/**
 * Logo d'un réseau social (fichier dans public/logos), dessiné dans la couleur du texte courant.
 * Comme les logos d'outils : même technique, mais la couleur suit `color` (utile sur fond sombre).
 */
export default function SocialIcon({ name, size = 20 }: { name: string; size?: number }) {
  const url = `url(/logos/${name}.svg)`;
  return (
    <span
      aria-hidden="true"
      className="inline-block shrink-0 bg-current"
      style={{
        width: size,
        height: size,
        maskImage: url,
        WebkitMaskImage: url,
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
      }}
    />
  );
}
