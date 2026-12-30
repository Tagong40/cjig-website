import { cache } from 'react';
import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '@/keystatic.config';

const reader = createReader(process.cwd(), keystaticConfig);

export type ArticleCard = {
  slug: string;
  title: string;
  type: 'article' | 'press-release';
  date: string;
  summary: string;
  image: string | null;
  imageAlt: string;
  coverText: string;
  coverCaption: string;
  coverColour: 'navy' | 'teal' | 'aqua' | 'grey';
  /** Where the card goes: the article's own page, or the original elsewhere. */
  href: string | null;
  external: boolean;
  linkLabel: string;
};

/** Newest first. */
export const getArticles = cache(async (): Promise<ArticleCard[]> => {
  const entries = await reader.collections.articles.all();
  const cards = await Promise.all(
    entries.map(async ({ slug, entry }): Promise<ArticleCard> => {
      const { node } = await entry.body();
      const hasBody = node.children.length > 0;
      return {
        slug,
        title: entry.title,
        type: entry.type,
        date: entry.date ?? '',
        summary: entry.summary,
        image: entry.image,
        imageAlt: entry.imageAlt,
        coverText: entry.coverText,
        coverCaption: entry.coverCaption,
        coverColour: entry.coverColour,
        href: hasBody ? `/news/${slug}` : entry.externalUrl,
        external: !hasBody,
        linkLabel: hasBody ? 'Read more' : entry.externalLabel || 'Read more',
      };
    }),
  );
  return cards.sort((a, b) => b.date.localeCompare(a.date));
});

export const getArticle = cache(async (slug: string) => {
  const entry = await reader.collections.articles.read(slug);
  if (!entry) return null;
  const { node } = await entry.body();
  return node.children.length > 0 ? { ...entry, node } : null;
});

export const getVideos = cache(async () => {
  const entries = await reader.collections.videos.all();
  return entries
    .map(({ slug, entry }) => ({ slug, ...entry }))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
});

export const getPeople = cache(async () => {
  const entries = await reader.collections.people.all();
  const people = entries
    .map(({ slug, entry }) => ({ slug, ...entry }))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  return {
    board: people.filter((p) => p.group === 'board'),
    directors: people.filter((p) => p.group === 'director'),
    staff: people.filter((p) => p.group === 'staff'),
  };
});

export type Person = Awaited<ReturnType<typeof getPeople>>['board'][number];

export const getHome = cache(() => reader.singletons.home.readOrThrow());
export const getSettings = cache(() => reader.singletons.settings.readOrThrow());

export function formatDate(date: string | null, style: 'month' | 'full' = 'month') {
  if (!date) return '';
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    timeZone: 'UTC',
    month: 'long',
    year: 'numeric',
    ...(style === 'full' ? { day: 'numeric' } : {}),
  });
}
