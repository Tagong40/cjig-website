'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Our People', href: '/our-people' },
  { label: 'Our Work', href: '/our-work' },
  { label: 'News & Insights', href: '/news' },
];

export function SiteHeader({ linkedin }: { linkedin: string | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header
      className="header"
      onKeyDown={(event) => {
        if (event.key === 'Escape') close();
      }}
    >
      <div className="container header-bar">
        <Link href="/" className="header-logo" onClick={close}>
          <Image src="/images/brand/logo.png" alt="CJIG, Civic Justice Initiative Ghana: home" width={720} height={204} loading="eager" />
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
          </svg>
        </button>
        <div id="site-menu" className={open ? 'header-menu is-open' : 'header-menu'}>
          <nav aria-label="Main">
            {links.map(({ label, href }) => (
              <Link key={href} href={href} onClick={close} aria-current={isActive(href) ? 'page' : undefined}>
                {label}
                {isActive(href) && <motion.span layoutId="nav-underline" className="nav-underline" />}
              </Link>
            ))}
          </nav>
          {linkedin && (
            <a className="header-linkedin" href={linkedin}>
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <rect x="1" y="1" width="22" height="22" rx="3" fill="currentColor" />
                <path d="M7 10v7.5M11.4 17.5V10M11.4 13.4c0-2 1.2-3.2 2.9-3.2s2.7 1.2 2.7 3.2v4.1" fill="none" stroke="#fff" strokeWidth="2.3" />
                <circle cx="7" cy="6.7" r="1.45" fill="#fff" />
              </svg>
              <span>Follow CJIG on LinkedIn</span>
            </a>
          )}
          <Link href="/get-involved" className="button header-cta" onClick={close}>
            Get Involved
          </Link>
        </div>
      </div>
    </header>
  );
}
