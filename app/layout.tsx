import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import LenisProvider from '@/app/components/layout/LenisProvider';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Cloots | Smart Fashion Discovery',
  description:
    'Cloots helps users discover clothing through a smooth, interactive, scroll-based experience powered by AI style matching.',
  keywords: ['Cloots', 'fashion app', 'clothing discovery', 'style recommendation', 'AI fashion'],
  openGraph: {
    title: 'Cloots',
    description: 'Discover fashion through an interactive scroll experience.',
    siteName: 'Cloots',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cloots | Smart Fashion Discovery',
    description: 'Discover fashion through an interactive scroll experience.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable}`}>
      <body className="bg-black text-white antialiased">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
