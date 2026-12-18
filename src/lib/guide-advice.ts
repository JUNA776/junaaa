import { tasks, minutes } from './stats';
import type { Mistake } from './grading';

// 按原计划顺序安排，时间不够时只拆分知识卡，不截断整组练习。
export function sessionPlan(progress: Record<string, boolean>, budget: number) {
  const items = [];
  let left = budget;
  for (const task of tasks) {
    if (progress[task.id]) continue;
    const duration = minutes(task);
    const partial = duration > left;
    if (partial && (!task.link.startsWith('/learn/') || left < 15)) break;
    const spend = Math.min(left, duration);
    items.push({ task, spend, partial });
    left -= spend;
    if (left <= 0) break;
  }
  return items;
}

// 只推荐题库中仍然可以重做的题。同次数时先看最近一次答错的题。
export function reviewPick(wrong: Mistake[], available: Set<string>) {
  return wrong.filter(m => available.has(m.slug))
    .sort((a, b) => b.wrongCount - a.wrongCount ||
      Date.parse(b.lastWrongAt) - Date.parse(a.lastWrongAt))[0];
}
