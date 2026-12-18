import { sitePath } from './paths';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Guide = CollectionEntry<'guides'>;
export const guideURL = (id: string) => sitePath('/guide/' + id + '/');

export async function getGuides() {
  const entries = await getCollection('guides');
  const orders = new Set<number>();
  for (const { id, data, body } of entries) {
    if (orders.has(data.order)) throw new Error(id + ' 的指南排序重复');
    if (!body?.trim()) throw new Error(id + ' 缺少指南正文');
    orders.add(data.order);
  }
  return entries.sort((a, b) => a.data.order - b.data.order);
}
