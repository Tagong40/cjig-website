'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export type Slide = { image: string; alt: string; credit: string; position: string };

const SECONDS_PER_SLIDE = 6;

export function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const many = slides.length > 1;

  // Respect the visitor's "reduce motion" setting: start paused.
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setPlaying(!query.matches);
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, []);

  // Depending on `current` restarts the wait after a visitor picks a photo.
  useEffect(() => {
    if (!playing || !many) return;
    const timer = setTimeout(() => setCurrent((current + 1) % slides.length), SECONDS_PER_SLIDE * 1000);
    return () => clearTimeout(timer);
  }, [playing, many, current, slides.length]);

  const credit = slides[current]?.credit;

  return (
    <>
      <section className="hero">
        <div className="hero-photos">
          {slides.map((slide, i) => (
            <motion.div
              key={slide.image}
              className="hero-photo"
              initial={false}
              animate={{ opacity: i === current ? 1 : 0 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                aria-hidden={i !== current}
                fill
                sizes="(max-width: 700px) 100vw, 75vw"
                preload={i === 0}
                loading={i === 0 ? undefined : 'eager'}
                fetchPriority={i === 0 ? 'high' : 'low'}
                style={{ objectPosition: slide.position }}
              />
            </motion.div>
          ))}
        </div>
        <div className="hero-shade" />
        <div className="container hero-content">
          <h1>
            <span>Knowledge</span> <span>for Reform.</span> <span>Action for</span> <span>Civic Justice.</span>
          </h1>
          <p>
            We are an independent, non-profit organisation supporting governance and legal reforms in Ghana through
            research, knowledge production, and civic action.
          </p>
          <div className="hero-actions">
            <Link href="/get-involved" className="button button-large">Get involved</Link>
            <Link href="/our-work" className="hero-link">See our work</Link>
          </div>
        </div>
        {many && (
          <div className="hero-controls" role="group" aria-label="Hero photos">
            {slides.map((slide, i) => (
              <button
                key={slide.image}
                type="button"
                className="hero-dot"
                aria-label={`Show photo ${i + 1} of ${slides.length}`}
                aria-current={i === current ? 'true' : undefined}
                onClick={() => setCurrent(i)}
              >
                <span />
              </button>
            ))}
            <button
              type="button"
              className="hero-toggle"
              aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
              onClick={() => setPlaying(!playing)}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path d={playing ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5l11 7-11 7z'} />
              </svg>
            </button>
          </div>
        )}
      </section>
      <p className="hero-credit">{credit ? `Photo: ${credit}` : ''}</p>
    </>
  );
}
