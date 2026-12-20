import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Noto_Serif_Bengali } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

const bengaliSerif = Noto_Serif_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600'],
  variable: '--font-bengali',
});

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'The Atelier of Verse — Interactive Poetry Museum',
  description: 'A whimsical pastel and gold poetry exhibition space.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${bengaliSerif.variable} ${sans.variable}`}>
      <body className="font-sans antialiased selection:bg-[#FAF0F2] selection:text-[#23272A]">
        <Suspense fallback={<div className="h-16 border-b border-[#E6DFD3]/80 bg-[#FCFBF9]" />}>
          <Navbar />
        </Suspense>
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}

