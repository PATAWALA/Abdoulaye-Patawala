import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Abdoulaye Patawala — Développeur web à Cotonou',
    short_name: 'Patawala',
    description: 'Sites sur-mesure, agents IA et plateformes. Cotonou, Bénin, à distance.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F3EFE7',
    theme_color: '#B93015',
    lang: 'fr',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
