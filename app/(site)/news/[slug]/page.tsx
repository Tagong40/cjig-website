import Markdoc from '@markdoc/markdoc';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';
import { formatDate, getArticle, getArticles } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getArticles()).filter((a) => !a.external).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.summary,
    openGraph: { type: 'article', title: article.title, description: article.summary, publishedTime: article.date ?? undefined, ...(article.image ? { images: [article.image] } : {}) },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();
  return (
    <article className="container article-page">
      <Link href="/news" className="text-link">All news</Link>
      <h1>{article.title}</h1>
      <p className="lead">{article.summary}</p>
      <p className="meta">
        {article.type === 'press-release' ? 'Press release' : 'Article'}, <time dateTime={article.date ?? undefined}>{formatDate(article.date, 'full')}</time>
      </p>
      {article.image && (
        <div className="article-photo">
          <Image src={article.image} alt={article.imageAlt} fill preload sizes="(max-width: 1280px) 100vw, 1136px" />
        </div>
      )}
      <div className="article-body">
        {Markdoc.renderers.react(Markdoc.transform(article.node), React)}
        {article.externalUrl && <p><a href={article.externalUrl}>{article.externalLabel || 'Read the original'}</a></p>}
      </div>
    </article>
  );
}
