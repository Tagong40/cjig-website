import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { type ArticleCard as Article, formatDate } from '@/lib/content';

function ArticleLink({ article, className, children }: { article: Article; className?: string; children: ReactNode }) {
  if (!article.href) return <>{children}</>;
  return article.external ? (
    <a href={article.href} className={className}>{children}</a>
  ) : (
    <Link href={article.href} className={className}>{children}</Link>
  );
}

function Cover({ article, large }: { article: Article; large?: boolean }) {
  if (article.image) {
    return (
      <div className="cover">
        <Image src={article.image} alt={article.imageAlt} fill sizes={large ? '(max-width: 900px) 100vw, 740px' : '(max-width: 700px) 100vw, 380px'} />
      </div>
    );
  }
  const length = article.coverText.length;
  const size = length <= 5 ? 'cover-short' : length <= 7 ? 'cover-medium' : 'cover-long';
  return (
    <div className={`cover cover-${article.coverColour} ${size}`}>
      <span className="cover-text">{article.coverText}</span>
      <span className="cover-caption">{article.coverCaption}</span>
    </div>
  );
}

type Props = { article: Article; featured?: boolean; compact?: boolean };

export function ArticleCard({ article, featured, compact }: Props) {
  const kind = article.type === 'press-release' ? 'Press release' : 'Article';
  return (
    <article className={featured ? 'article-card is-featured' : 'article-card'}>
      <Cover article={article} large={featured} />
      <div>
        <h3>
          <ArticleLink article={article}>{article.title}</ArticleLink>
        </h3>
        {!compact && <p className="article-summary">{article.summary}</p>}
        <p className="meta">
          {compact ? `${kind}, ` : ''}
          <time dateTime={article.date}>{formatDate(article.date)}</time>
        </p>
        {!compact && <ArticleLink article={article} className="text-link">{article.linkLabel}</ArticleLink>}
      </div>
    </article>
  );
}
