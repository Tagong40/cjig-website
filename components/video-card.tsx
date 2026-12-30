'use client';

import { useState } from 'react';

type Props = { title: string; byline: string; url: string; teal?: boolean };

/** Works out the embed address from any normal YouTube link, keeping a start time if there is one. */
function embedUrl(link: string) {
  try {
    const url = new URL(link);
    const id = url.hostname === 'youtu.be' ? url.pathname.slice(1) : (url.searchParams.get('v') ?? url.pathname.split('/').pop());
    if (!id || !/^[\w-]{11}$/.test(id)) return null;
    const start = Number.parseInt(url.searchParams.get('t') ?? '', 10);
    return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start > 0 ? `&start=${start}` : ''}`;
  } catch {
    return null;
  }
}

/** YouTube loads only after the visitor presses play, which keeps the page fast and free of its cookies. */
export function VideoCard({ title, byline, url, teal }: Props) {
  const [playing, setPlaying] = useState(false);
  const src = embedUrl(url);
  return (
    <article className="video-card">
      <div className={teal ? 'video-frame is-teal' : 'video-frame'}>
        {playing && src ? (
          <iframe src={src} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        ) : (
          <button type="button" onClick={() => (src ? setPlaying(true) : window.open(url, '_blank', 'noopener'))} aria-label={`Play video: ${title}`}>
            <svg viewBox="0 0 96 96" width="96" height="96" aria-hidden="true">
              <circle cx="48" cy="48" r="48" fill={teal ? '#0B2D45' : '#00A7A7'} />
              <path d="M39 30L69 48L39 66Z" fill={teal ? '#C9F2ED' : '#0B2D45'} />
            </svg>
          </button>
        )}
      </div>
      <h3>{title}</h3>
      <p className="meta">{byline}</p>
      <a className="text-link" href={url}>Watch on YouTube</a>
    </article>
  );
}
