import React from 'react';
import type { Tool } from '@/content/serviceList';

/** Couleur officielle de chaque marque. Absent = noir de la marque (logo en encre). */
const BRAND_COLORS: Record<string, string> = {
  claude: '#D97757',
  googlegemini: '#8E75B2',
  n8n: '#EA4B71',
  supabase: '#3FCF8E',
  react: '#61DAFB',
  typescript: '#3178C6',
  tailwindcss: '#06B6D4',
  pwa: '#5A0FC8',
  googlesearchconsole: '#458CF5',
  whatsapp: '#25D366',
  mistralai: '#FA520F',
  make: '#6D00CC',
  zapier: '#FF4F00',
  googlesheets: '#34A853',
  facebook: '#0866FF',
  instagram: '#E4405F',
  linkedin: '#0A66C2',
};

/**
 * Logo d'un outil, dans la couleur de sa marque (encre quand la marque est noire) (fichier dans public/logos).
 * Sans logo officiel disponible : une pastille avec l'initiale, à remplacer par le vrai logo.
 */
export default function ToolLogo({ tool, size = 28, colored = false }: { tool: Tool; size?: number; colored?: boolean }) {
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
  const brand = colored ? BRAND_COLORS[tool.logo] : undefined;
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 ${brand ? '' : 'bg-ink'}`}
      style={{
        backgroundColor: brand,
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
