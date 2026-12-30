'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { type ReactNode, useState } from 'react';

const filters = ['All', 'Articles', 'Press releases', 'Videos'] as const;
type Filter = (typeof filters)[number];

type Props = { articles: ReactNode; pressReleases: ReactNode; videos: ReactNode; hasPressReleases: boolean };

export function NewsBrowser({ articles, pressReleases, videos, hasPressReleases }: Props) {
  const [filter, setFilter] = useState<Filter>('All');
  const show = (name: Filter) => filter === 'All' || filter === name;
  return (
    <>
      <section className="container news-intro">
        <div>
          <h1>News &amp; Insights</h1>
          <p className="lead">Analysis, updates and stories from our work.</p>
          <div role="group" aria-label="Filter by type" className="filters">
            {filters.map((name) => (
              <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <figure>
          <Image src="/images/photos/press.jpg" alt="Journalists with video cameras and headphones filming at a public event" width={1024} height={683} loading="eager" sizes="(max-width: 1000px) 100vw, 540px" />
          <figcaption>Photo: CDD-Ghana</figcaption>
        </figure>
      </section>
      <Panel visible={show('Articles')}>{articles}</Panel>
      <Panel visible={filter === 'Press releases' || (filter === 'All' && hasPressReleases)}>{pressReleases}</Panel>
      <Panel visible={show('Videos')}>{videos}</Panel>
    </>
  );
}

/** Stays in the page while filtered out, so search engines see everything and videos keep their place. */
function Panel({ visible, children }: { visible: boolean; children: ReactNode }) {
  return (
    <motion.div hidden={!visible} initial={false} animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: visible ? 0.4 : 0 }}>
      {children}
    </motion.div>
  );
}
