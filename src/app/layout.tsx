import type { Metadata } from 'next';
import { PortfolioLoader } from '@/components/PortfolioLoader';
import './globals.css';

const siteTitle = 'Muhammad Hassaan Tahir | MERN Stack Developer';
const siteDescription =
  'Portfolio of Muhammad Hassaan Tahir, a MERN Stack Developer building responsive full-stack web applications with React, Next.js, Node.js, and MongoDB.';
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://hassaantahir.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: 'Muhammad Hassaan Tahir Portfolio',
  keywords: [
    'Muhammad Hassaan Tahir',
    'MERN Stack Developer',
    'Full-Stack Developer',
    'React',
    'Next.js',
    'Node.js',
    'MongoDB',
  ],
  openGraph: {
    type: 'website',
    title: siteTitle,
    description: siteDescription,
    siteName: 'Muhammad Hassaan Tahir Portfolio',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <PortfolioLoader />
        {children}
      </body>
    </html>
  );
}
