import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display, Amiri } from 'next/font/google';
import '@/styles/globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  preload: true,
});

const amiri = Amiri({
  subsets: ['arabic'],
  variable: '--font-amiri',
  display: 'swap',
  weight: ['400', '700'],
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: 'Sakina Rahma - Villa de Retraite au Maroc',
    template: '%s | Sakina Rahma',
  },
  description: 'Villa de retraite de luxe dans la vallée de l\'Ourika, Maroc. Séjours entre femmes, retraites bien-être et location privée. Hammam, piscine, vue Atlas.',
  keywords: ['retraite Maroc', 'villa Ourika', 'séjour bien-être', 'hammam', 'location privée Maroc', 'retraite femmes'],
  authors: [{ name: 'Nadia Sabir' }],
  creator: 'Sakina Rahma',
  publisher: 'Sakina Rahma',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://sakinarahma.com',
    siteName: 'Sakina Rahma',
    title: 'Sakina Rahma - Villa de Retraite au Maroc',
    description: 'Villa de retraite de luxe dans la vallée de l\'Ourika. Séjours entre femmes, retraites et location privée.',
    images: [
      {
        url: '/images/hero/hero-desktop.webp',
        width: 1920,
        height: 1080,
        alt: 'Villa Sakina Rahma - Vue sur l\'Atlas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sakina Rahma - Villa de Retraite au Maroc',
    description: 'Villa de retraite de luxe dans la vallée de l\'Ourika. Séjours entre femmes, retraites et location privée.',
    images: ['/images/hero/hero-desktop.webp'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: '#e36b3a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable} ${amiri.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-white focus:text-terracotta-600">
          Aller au contenu principal
        </a>
        <Header />
        <main id="main-content" className="flex-1" role="main">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}