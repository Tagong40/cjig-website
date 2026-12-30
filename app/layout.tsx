import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { siteUrl } from '@/lib/site';

const description =
  'An independent, non-profit organisation supporting governance and legal reforms in Ghana through research, knowledge production, and civic action.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Civic Justice Initiative-Ghana (CJIG)', template: '%s | CJIG' },
  description,
  openGraph: { siteName: 'Civic Justice Initiative-Ghana', type: 'website', locale: 'en_GB' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#0B2D45' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
