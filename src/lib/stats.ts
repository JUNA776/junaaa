import plan from '../data/plan.json';
import type { Mistake } from './grading';

export const phases = plan.phases;
export const phaseTasks = phases.map(phase => phase.weeks.flatMap(week => week.tasks));
export const tasks = phaseTasks.flat();
export type Task = typeof tasks[number];
type Progress = Record<string, boolean>;

// 用北京时间确定自然日，之后只对日期做整天运算。
const localDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone:'Asia/Shanghai', year:'numeric', month:'2-digit', day:'2-digit',
});
export const today = (now = new Date()) => localDate.format(now);
const dayMs = 86400000;
const shift = (day:string, n:number) => new Date(Date.parse(day)+dayMs*n).toISOString().slice(0,10);
export function validDay(day:string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isFinite(Date.parse(day)) && shift(day,0) === day;
}
export function countdown(exam:string|null, day:string) {
  if (!exam) return '时间待公布';
  const left = (Date.parse(exam)-Date.parse(day))/dayMs;
  return left > 0 ? '距考试 '+left+' 天' : left === 0 ? '今天考试' : '考试已结束';
}

export function calendar(checkins:string[], activity:string[], day:string) {
  const valid = (d:string) => validDay(d) && d <= day;
  const checked = new Set(checkins.filter(valid));
  const studied = new Set([...activity.filter(valid),...checked]);
  // 今天尚未打卡时，昨天结束的连续记录仍可延续。
  let cursor = checked.has(day) ? day : shift(day,-1);
  let streak = 0;
  while (checked.has(cursor)) {
    streak++;
    cursor = shift(cursor,-1);
  }
  const dates = Array.from({length:30}, (_,i) => {
    const date = shift(day,i-29);
    return { date, checked:checked.has(date), studied:studied.has(date), number:Number(date.slice(-2)) };
  });
  const startColumn = new Date(dates[0].date).getUTCDay() || 7;
  return { dates, startColumn, streak, total:studied.size, signed:checked.has(day) };
}

export function completion(items:Task[], progress:Progress) {
  const done = items.filter(task => progress[task.id] === true).length;
  return {done, total:items.length, percent:items.length ? Math.round(100*done/items.length) : 0};
}

export function overview(progress:Progress) {
  const stages = phaseTasks.map(items => completion(items,progress));
  const active = stages.findIndex(s => s.done < s.total);
  const next = tasks.find(task => !progress[task.id]);
  return { ...completion(tasks, progress), stages, active, next };
}

export function moduleStats(modules:readonly string[], progress:Progress) {
  return modules.map(name => ({name,...completion(tasks.filter(task=>task.module===name),progress)}));
}

// 同一道题错多次也只计一道。已下架的题没有当前模块，不参与排序。
export function weakest(wrong:Mistake[], index:Map<string,string>) {
  const counts = new Map<string, number>();
  for (const slug of new Set(wrong.map(item=>item.slug))) {
    const name = index.get(slug);
    if (name) counts.set(name,(counts.get(name) ?? 0)+1);
  }
  return Array.from(counts, ([name,count])=>({name,count})).sort((a,b)=>b.count-a.count).slice(0,3);
}
export const minutes = (task:Task) => Math.round(task.hours*60);
export const accuracy = (correct:number, total:number) => total ? Math.round(100*correct/total)+'%' : '暂无';
