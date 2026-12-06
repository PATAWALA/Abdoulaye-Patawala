import React from 'react';
import type { Tool } from '@/content/serviceList';

/**
 * Logo d'un outil, en encre (fichier dans public/logos).
 * Sans logo officiel disponible : une pastille avec l'initiale, à remplacer par le vrai logo.
 */
export default function ToolLogo({ tool, size = 28 }: { tool: Tool; size?: number }) {
  if (!tool.logo) {
    return (
      <span
        aria-hidden="true"
        style={{ width: size, height: size, fontSize: size * 0.5 }}
        className="inline-flex shrink-0 items-center justify-center rounded-md border border-ink font-mono font-medium leading-none"
      >
        {tool.name.charAt(0)}
      </span>
    );
  }
  const url = `url(/logos/${tool.logo}.svg)`;
  return (
    <span
      aria-hidden="true"
      className="inline-block shrink-0 bg-ink"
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
