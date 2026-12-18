import { sitePath } from '../lib/paths';
import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { siteName, siteDescription } from '../data/site';
import { getCards, cardURL } from '../lib/knowledge';
import { getGuides, guideURL } from '../lib/guides';

export const GET: APIRoute = async ({ site }) => {
  const [cards, guides] = await Promise.all([getCards(), getGuides()]);
  const items = [
    ...cards.map(({ id, data }) => ({ data, link: cardURL(id), category: data.module })),
    ...guides.map(({ id, data }) => ({ data, link: guideURL(id), category: '备考指南' })),
  ].sort((a, b) => b.data.updated.getTime() - a.data.updated.getTime());
  return rss({
    title: siteName + '知识卡与备考指南',
    description: siteDescription,
    site: new URL(sitePath('/'), site),
    items: items.map(({ data, link, category }) => ({
      title: data.title,
      description: data.summary,
      link,
      pubDate: data.updated,
      categories: [category],
    })),
    customData: '<language>zh-CN</language>',
  });
};
