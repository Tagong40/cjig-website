'use client';

import { type CSSProperties, type ReactNode, type RefObject, useEffect, useRef } from 'react';

type Props = {
  as?: 'div' | 'article' | 'figure';
  className?: string;
  /** Position in a row: each step starts slightly later than the one before. */
  step?: number;
  children: ReactNode;
};

/**
 * Marks an element `is-waiting` while it is still below the screen once the page is running,
 * and clears the mark when it scrolls into view. Styles decide what waiting looks like.
 */
export function useWaitUntilInView(ref: RefObject<Element | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.classList.add('is-waiting');
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      el.classList.remove('is-waiting');
      observer.disconnect();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.classList.remove('is-waiting');
    };
  }, [ref]);
}

/**
 * Fades and lifts its content into place the first time it scrolls into view.
 * Content is visible in the page as sent, so it always shows if scripts are slow or fail.
 * Only content still below the screen once the page is running waits to fade in.
 */
export function Reveal({ as: Tag = 'div', className = '', step = 0, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useWaitUntilInView(ref);

  const style = step ? ({ '--reveal-delay': `${step * 90}ms` } as CSSProperties) : undefined;
  return (
    <Tag ref={ref} className={`reveal ${className}`.trim()} style={style}>
      {children}
    </Tag>
  );
}
