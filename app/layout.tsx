import type { Metadata, Viewport } from 'next';
import { LenisProvider } from '@/components/lenis-provider';
import { Cursor } from '@/components/cursor';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { brand } from '@/constants/site';
import { structuredData } from '@/lib/seo';
import '@/styles/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://hexing.example.com'),
  title: {
    default: `${brand.name} | Luxury Ecommerce Homepage`,
    template: `%s | ${brand.name}`
  },
  description: brand.description,
  openGraph: {
    title: `${brand.name} | The Nocturne Collection`,
    description: brand.description,
    url: '/',
    siteName: brand.name,
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${brand.name} editorial homepage preview`
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${brand.name} | The Nocturne Collection`,
    description: brand.description
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FFFFFF',
  colorScheme: 'light'
};

import { WhatsAppButton } from '@/components/whatsapp-button';

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <LenisProvider>
          <Cursor />
          <Header />
          {children}
          <Footer />
          <WhatsAppButton />
        </LenisProvider>
      </body>
    </html>
  );
}
