import './globals.css';
import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });

const siteUrl = 'https://finflow.com.br';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'FinFlow — Gestão Financeira Corporativa para Empresas',
    template: '%s | FinFlow',
  },
  description:
    'Centralize fluxo de caixa, contas a pagar e receber, conciliação bancária, relatórios e indicadores em tempo real. A plataforma financeira inteligente para empresas.',
  keywords: [
    'gestão financeira',
    'fluxo de caixa',
    'contas a pagar',
    'contas a receber',
    'conciliação bancária',
    'DRE',
    'indicadores financeiros',
    'software financeiro',
    'finanças empresariais',
  ],
  authors: [{ name: 'FinFlow' }],
  creator: 'FinFlow',
  publisher: 'FinFlow',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'FinFlow',
    title: 'FinFlow — Gestão Financeira Corporativa para Empresas',
    description:
      'Centralize fluxo de caixa, contas a pagar e receber, conciliação bancária, relatórios e indicadores em tempo real.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'FinFlow — Gestão Financeira Corporativa' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FinFlow — Gestão Financeira Corporativa',
    description:
      'Centralize fluxo de caixa, contas, conciliação e indicadores em tempo real.',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/favicon.ico',
    apple: '/icon.png',
  },
  category: 'finance',
};

export const viewport = {
  themeColor: '#0f4c81',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'FinFlow',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web',
  description:
    'Plataforma de gestão financeira corporativa para empresas. Fluxo de caixa, contas a pagar e receber, conciliação bancária, relatórios e indicadores em tempo real.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
  publisher: {
    '@type': 'Organization',
    name: 'FinFlow',
    url: siteUrl,
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '12000',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jakarta.variable}`}>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
