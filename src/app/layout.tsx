import type { Metadata, Viewport } from 'next';
import { brand } from '@/config/brand';
import './globals.css';
import './locale.css';
import './video-theme.css';

export const metadata: Metadata = {
  title: { default: brand.name, template: brand.titleTemplate },
  description: brand.description,
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icon.svg' },
  robots: { index: true, follow: true },
  openGraph: {
    title: brand.name,
    description: brand.description,
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#173c29',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
