import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleCard } from '@/components/article-card';
import { NewsBrowser } from '@/components/news-browser';
import { Reveal } from '@/components/reveal';
import { VideoCard } from '@/components/video-card';
import { getArticles, getVideos } from '@/lib/content';

export const metadata: Metadata = { title: 'News & Insights', description: 'Analysis, updates and stories from our work.' };

export default async function NewsPage() {
  const [all, videos] = await Promise.all([getArticles(), getVideos()]);
  const [lead, ...articles] = all.filter((a) => a.type === 'article');
  const press = all.filter((a) => a.type === 'press-release');

  return (
    <NewsBrowser
      hasPressReleases={press.length > 0}
      articles={
        <section className="container news-section">
          <h2>Articles</h2>
          {lead ? <Reveal><ArticleCard article={lead} featured /></Reveal> : <p>No articles yet.</p>}
          <div className="card-grid">{articles.map((a, i) => <Reveal key={a.slug} step={i % 3}><ArticleCard article={a} /></Reveal>)}</div>
        </section>
      }
      pressReleases={
        <section className="container news-section">
          <h2>Press releases</h2>
          {press.length > 0 ? (
            <div className="card-grid">{press.map((a, i) => <Reveal key={a.slug} step={i % 3}><ArticleCard article={a} /></Reveal>)}</div>
          ) : (
            <div className="empty-panel">
              <p className="empty-title">No press releases yet</p>
              <p>For media enquiries, send us a message and we will get back to you.</p>
              <Link href="/get-involved" className="text-link">Contact CJIG</Link>
            </div>
          )}
        </section>
      }
      videos={
        <section className="band-offwhite">
          <div className="container news-section">
            <h2>Videos</h2>
            <div className="video-grid">
              {videos.map((v, i) => (
                <Reveal key={v.slug} step={i % 2}>
                  <VideoCard title={v.title} byline={v.byline} url={v.url ?? ''} teal={i % 2 === 1} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      }
    />
  );
}
