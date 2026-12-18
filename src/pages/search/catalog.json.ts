import { sitePath } from '../../lib/paths';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteDescription } from '../../data/site';
import { getCards, cardURL, difficulty } from '../../lib/knowledge';
import { formulaGroups, formulaURL } from '../../lib/formulas';
import { getGuides, guideURL } from '../../lib/guides';
import type { SearchDocument } from '../../lib/search-types';

function searchableText(text: string) {
  return text.replace(/<\/?[a-z][^>]*>/gi, ' ')
    .replace(/\\[A-Za-z]+|[{}$#*_\x60]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

export const GET: APIRoute = async () => {
  const [cards, groups, exercises, guides] = await Promise.all([
    getCards(), formulaGroups(), getCollection('exercises'), getGuides(),
  ]);
  const pages = [
    ['广东普通专升本高等数学', '/', siteDescription],
    ['高数考情', '/exam/', '查看广东普通专升本高等数学的参考题型、分值、考试范围与报名节点。'],
    ['学习路径', '/learn/', '按模块浏览高数知识卡，阅读分步例题并完成随堂自测。'],
    ['备考指南', '/guide/', '按需要选择零基础衔接、三阶段备考或错题复盘。'],
    ['题库练习', '/practice/', '按模块、知识卡和难度筛选高数单选题，交卷后查看分步解析。'],
    ['学习计划', '/plan/', '按基础、强化、冲刺推进高数学习，勾选任务并每日打卡。'],
    ['学习进度', '/progress/', '查看计划完成率、累计学习天数、练习正确率和薄弱模块。'],
    ['错题本', '/wrongbook/', '重做错题、标记错因并回顾知识卡。'],
    ['高数公式速查', '/formulas/', '查阅极限、求导、不定积分与定积分公式，支持 A4 双栏打印。'],
    ['曲线上一点的切线斜率', '/tangent/', '从抛物线上的割线斜率推导切线斜率，直观理解导数。'],
  ];
  const records: SearchDocument[] = pages.map(([title, url, description]) =>
    ({ title, url: sitePath(url), description, kind: 'page', content: '' }));
  for (const { id, data, body } of guides) {
    records.push({
      title: data.title,
      description: data.summary,
      content: searchableText([data.topic, ...data.tags, body?.replace(/\]\([^)]+\)/g, ']')].join(' ')),
      url: guideURL(id),
      kind: 'guide',
    });
  }
  for (const { id, data, body } of cards) {
    records.push({
      title: data.title,
      description: data.summary,
      content: [data.module, ...data.tags, searchableText(body ?? '')].join(' '),
      url: cardURL(id),
      kind: 'lesson',
    });
  }
  for (const { name, entries } of groups) {
    for (const { id, data, body } of entries) {
      const tags = cards.find(card => card.id === data.card)?.data.tags ?? [];
      records.push({
        title: data.title,
        description: name + ' · 适用条件、易错提醒与例题',
        content: searchableText([...tags, data.formula, data.condition, data.pitfall, body].join(' ')),
        url: formulaURL(id),
        kind: 'formula',
      });
    }
  }
  for (const { id, data } of exercises) {
    records.push({
      title: data.tags.join(' · '),
      description: [data.module, difficulty[data.difficulty] + '单选题'].join(' · '),
      content: searchableText(data.module + ' ' + data.question),
      url: sitePath('/practice/?question=' + encodeURIComponent(id)),
      kind: 'exercise',
    });
  }
  return Response.json(records);
};
