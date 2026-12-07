import { Bricolage_Grotesque, IBM_Plex_Mono } from 'next/font/google';
import { generateWebSiteSchema, generatePersonSchema, JsonLd } from '@/lib/structured-data';
import { generateBaseMetadata, siteConfig } from '@/lib/metadata';
import ClientLayout from './ClientLayout';
import './globals.css';
import type { Metadata } from 'next';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = generateBaseMetadata({
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth" data-scroll-behavior="smooth">
      <head>
        
        {/* VÉRIFICATION GOOGLE */}
        <meta name="google-site-verification" content="JsLn-cAbRgE_Dmw18OjOWigWtZU1X7cONrLGZrk2D64" />
        
        {/* JSON-LD */}
        <JsonLd data={generateWebSiteSchema()} />
        <JsonLd data={generatePersonSchema()} />
        
        {/* PERF */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#F3EFE7" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className={`${bricolage.variable} ${plexMono.variable} font-body bg-paper text-ink antialiased`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}