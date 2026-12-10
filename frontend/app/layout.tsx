import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import './globals.css';
import { CampusProvider } from '@/lib/store';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: { default: 'CampusFind', template: '%s | CampusFind' },
  description:
    'Find lost belongings, report found items, and connect with your campus community.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CampusProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:p-4"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <Link
            href="/"
            aria-label="Return to the CampusFind homepage"
            className="fixed bottom-4 left-4 z-40 rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md"
          >
            <Image src="/campusfind-logo.png" alt="" width={36} height={36} unoptimized />
          </Link>
        </CampusProvider>
      </body>
    </html>
  );
}
