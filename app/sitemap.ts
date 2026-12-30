import type { MetadataRoute } from 'next';
import { getArticles } from '@/lib/content';
import { siteUrl } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ['', '/about', '/our-people', '/our-work', '/news', '/get-involved'].map((path) => ({ url: siteUrl + path }));
  const articles = (await getArticles())
    .filter((a) => !a.external)
    .map((a) => ({ url: `${siteUrl}/news/${a.slug}`, lastModified: a.date }));
  return [...pages, ...articles];
}
