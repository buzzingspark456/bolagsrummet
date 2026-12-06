import type { Metadata } from 'next';
import { Inter, Newsreader, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/lib/siteConfig';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-source-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.displayName,
  creator: siteConfig.displayName,
  publisher: siteConfig.displayName,
  title: {
    default: `${siteConfig.displayName} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.displayName}`,
  },
  description: siteConfig.description,
  verification: {
    google: 'wzXJU6kRT8zDVRbPyhCh3-gGqiMLyAmj_Cr9Wr5glMw',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico?v=3', type: 'image/x-icon' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    siteName: siteConfig.displayName,
    title: `${siteConfig.displayName} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.displayName} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sv"
      className={`${inter.variable} ${newsreader.variable} ${sourceSerif.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#202A32]">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
