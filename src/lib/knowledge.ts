import { sitePath } from './paths';
import { getCollection, type CollectionEntry } from 'astro:content';
import { getExamData } from '../data/exam';

export type Card = CollectionEntry<'knowledge'>;
export const modules = getExamData().modules;
export const difficulty = { 1: '入门', 2: '基础', 3: '进阶' };
export const number = new Intl.NumberFormat('zh-CN', { minimumIntegerDigits: 2 });
export const cardURL = (id: string) => sitePath('/learn/' + id + '/');

function validateSections(id: string, md: string) {
  const sections = Array.from(md.matchAll(/^## (.+)$/gm), m => m[1].trim());
  const required = ['考点说明', '核心公式', '分步例题', '易错点', '随堂自测'];
  if (required.some((title, i) => sections[i] !== title)) {
    throw new Error(id + ' 请检查知识卡的章节标题与顺序');
  }
  const examples = Array.from(md.matchAll(/^### 例 (\d+)/gm), m => m[1]);
  const quizzes = md.split(/^### 自测 /m).slice(1);
  const hasSteps = quizzes.every((q, i) => q.trimStart().startsWith(String(i+1)) &&
    /<details>\s*<summary>.+?<\/summary>\s*\S[\s\S]*?<\/details>/.test(q));
  if (examples.join(',') !== '1,2,3' || quizzes.length !== 3 || !hasSteps) {
    throw new Error(id + ' 需要三道例题及三道附答案的自测，请检查题号与解析');
  }
}

export async function getCards() {
  const cards = await getCollection('knowledge');
  const ids = new Set(cards.map(c => c.id));
  const orders = new Set<string>();
  for (const {id, data, body} of cards) {
    const key = data.module + ':' + data.order;
    if (orders.has(key)) throw new Error(id + ' 的模块内排序重复');
    orders.add(key);
    for (const other of data.related) {
      if (!ids.has(other) || other === id) throw new Error(id + ' 的关联卡片无效 ' + other);
    }
    validateSections(id, body ?? '');
  }
  return cards.sort((a,b) => modules.indexOf(a.data.module) - modules.indexOf(b.data.module)
    || a.data.order - b.data.order);
}
