import { modules, type Card } from './knowledge';
import type { Task } from './stats';

export function taskName(task:Task, cards:Card[]) {
  const url = new URL(task.link,'https://local.invalid');
  if (!modules.includes(task.module) || url.origin !== 'https://local.invalid' || !task.link.startsWith('/')
    || !/^[a-z0-9]+(-[a-z0-9]+)+$/.test(task.id) || task.hours <= 0) {
    throw new Error('请检查任务编号、模块、时长和链接 '+task.id);
  }
  if (url.pathname === '/wrongbook/') return task.title || '复盘错题，检查易错点';
  const practice = url.pathname === '/practice/';
  const id = practice ? url.searchParams.get('card') : url.pathname.slice(7,-1);
  if (practice && !id && url.searchParams.get('module')===task.module) return task.title || task.module+'混合练习';
  const card = cards.find(c=>c.id===id && c.data.module===task.module);
  if (!card || !(practice || url.pathname.startsWith('/learn/'))) throw new Error('任务缺少对应课程 '+task.id);
  return task.title || (practice?'练习':'学习')+' · '+card.data.tags.join('与');
}
