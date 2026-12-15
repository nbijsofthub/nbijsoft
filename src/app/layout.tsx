import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { siteConfig } from '@/config/siteConfig';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const baseUrl = `https://${siteConfig.website}`;
const organizationId = `${baseUrl}/#organization`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': organizationId,
      name: siteConfig.name,
      alternateName: 'nBijSoft',
      url: baseUrl,
      telephone: `+91${siteConfig.contactNumber}`,
      email: siteConfig.email,
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/logo-mark.svg`,
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: `+91${siteConfig.contactNumber}`,
        email: siteConfig.email,
        contactType: 'customer service',
        availableLanguage: ['English', 'Hindi'],
        areaServed: siteConfig.serviceAreas,
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Near Zudio, Harpale Vasti, Fursungi Road',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        postalCode: '412308',
        addressCountry: 'IN',
      },
      areaServed: siteConfig.serviceAreas,
      knowsAbout: siteConfig.services,
      description: siteConfig.description,
    },
    {
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      url: baseUrl,
      name: siteConfig.name,
      publisher: { '@id': organizationId },
      inLanguage: 'en-IN',
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'OPD & IPD Software in Pune | Custom Software | nBijSoft',
    template: `%s | ${siteConfig.name}`,
  },
  description: 'OPD and IPD software for clinics and hospitals in Pune and Nanded. nBijSoft builds custom business software for clients across Maharashtra, India and worldwide.',
  keywords: [
    'OPD software Pune',
    'IPD hospital software Maharashtra',
    'clinic management software India',
    'custom business software development',
    'custom software development Pune',
    'website and web application development',
  ],
  authors: [{ name: siteConfig.contactPerson }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: baseUrl,
    siteName: siteConfig.name,
    title: 'OPD & IPD Software in Pune | Custom Software | nBijSoft',
    description: 'OPD and IPD software for clinics and hospitals in Pune and Nanded. Custom business software for clients across Maharashtra, India and worldwide.',
    images: [
      {
        url: `/og-image.png`,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OPD & IPD Software in Pune | Custom Software | nBijSoft',
    description: 'OPD and IPD software for clinics and hospitals in Pune and Nanded. Custom business software across Maharashtra, India and worldwide.',
    images: [`/og-image.png`],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
  ],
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
    <html lang="en" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <head>
        <link rel="dns-prefetch" href="https://api.web3forms.com" />
        <link rel="dns-prefetch" href="https://formsubmit.co" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-16 lg:pt-20">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}