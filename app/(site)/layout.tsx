import type { ReactNode } from 'react';
import '@fontsource-variable/manrope';
import './globals.css';
import { MotionProvider } from '@/components/smooth-scroll';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { getSettings } from '@/lib/content';

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const { linkedin } = await getSettings();
  return (
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>
      <MotionProvider>
        <SiteHeader linkedin={linkedin} />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </MotionProvider>
    </div>
  );
}
