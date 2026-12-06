import React from 'react';
import { FULL, MARK } from './logo-data';

interface LogoProps {
  /** « full » : symbole + nom. « mark » : symbole seul. */
  variant?: 'full' | 'mark';
  /** « ink » : nom en encre (fond clair). « paper » : nom en clair (fond sombre). */
  tone?: 'ink' | 'paper';
  /** Hauteur en pixels. */
  height?: number;
  className?: string;
}

/**
 * Logo de la marque. Le dessin vient de logo-data.ts (généré) ;
 * les fichiers à utiliser hors du site sont dans public/logo/.
 */
export default function Logo({ variant = 'full', tone = 'ink', height = 44, className = '' }: LogoProps) {
  if (variant === 'mark') {
    return (
      <svg
        width={height}
        height={height}
        viewBox="0 0 512 512"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
        dangerouslySetInnerHTML={{ __html: MARK }}
      />
    );
  }
  return (
    <svg
      width={(height * FULL.width) / FULL.height}
      height={height}
      viewBox={`0 0 ${FULL.width} ${FULL.height}`}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      dangerouslySetInnerHTML={{ __html: tone === 'paper' ? FULL.paper : FULL.ink }}
    />
  );
}
