// 三类记录分开保存。清空练习时不影响知识卡、学习任务或打卡。
import type { Mistake } from './grading';
import { today, validDay } from './stats';

interface Practice { total: number; correct: number; wrong: Mistake[] }
type Progress = Record<string, boolean>;
let temporary = false;
const memory = new Map<string, string>();

function read<T>(key: string, fallback: T, valid: (data: T) => boolean): T {
  try {
    const raw = temporary ? memory.get(key) : localStorage.getItem(key);
    if (!raw) return fallback;
    memory.set(key, raw);
    const data = JSON.parse(raw);
    if (valid(data)) return data;
  } catch { /* 存储不可用或记录损坏时不覆盖原数据 */ }
  temporary = true;
  return fallback;
}

function write(key: string, data: unknown) {
  const raw = JSON.stringify(data);
  memory.set(key, raw);
  if (!temporary) {
    try { localStorage.setItem(key, raw); }
    catch { temporary = true; }
  }
  return !temporary;
}

export const keys = {
  practice: 'qingxi.math.practice.v1', progress: 'qingxi.math.progress.v1',
  checkins: 'qingxi.math.days.v1', activity: 'qingxi.math.activity.v1',
  titles: 'qingxi.math.titles.v1', review: 'qingxi.math.review.v1',
};
const {practice:practiceKey,progress:progressKey,checkins:daysKey} = keys;
export const isTemporary = () => temporary;

export function getPractice(): Practice {
  return read<Practice>(practiceKey, { total: 0, correct: 0, wrong: [] }, data =>
    Number.isSafeInteger(data.total) && Number.isSafeInteger(data.correct) &&
    data.total >= data.correct && data.correct >= 0 && Array.isArray(data.wrong) &&
    data.wrong.every(m => typeof m.slug === 'string' && Number.isSafeInteger(m.wrongCount)
      && m.wrongCount > 0 && Number.isInteger(m.chosen) && m.chosen >= 0 && m.chosen < 4
      && typeof m.lastWrongAt === 'string' && Number.isFinite(Date.parse(m.lastWrongAt))
      && (m.reason === undefined || typeof m.reason === 'string')));
}
export const setPractice = (data: Practice) => write(practiceKey, data);
export const clearPractice = () => setPractice({total:0, correct:0, wrong:[]});
export const getProgress = () => read<Progress>(progressKey, {}, data =>
  !!data && typeof data === 'object' && !Array.isArray(data) &&
  Object.values(data).every(v => typeof v === 'boolean'));
export const setProgress = (data: Progress) => write(progressKey, data);
const validDates = (data:string[]) => Array.isArray(data) && data.every(d => typeof d === 'string' && validDay(d));
export const getCheckins = () => read<string[]>(daysKey, [], validDates);
export const setCheckins = (days: string[]) => write(daysKey, [...new Set(days)]);
export const getActivity = () => read<string[]>(keys.activity, [], validDates);
export function recordStudy() {
  const dates = getActivity();
  const day = today();
  return dates.includes(day) ? !temporary : write(keys.activity,[...dates,day]);
}
export const getTitles = () => read<Record<string,string>>(keys.titles, {}, data =>
  !!data && typeof data === 'object' && !Array.isArray(data) &&
  Object.values(data).every(v => typeof v === 'string' && v.length <= 80));
export const setTitles = (titles:Record<string,string>) => write(keys.titles,titles);
export const getReview = () => read<string[]>(keys.review, [], data =>
  Array.isArray(data) && data.every(id => typeof id === 'string'));

export function snapshot() {
  return { progress:getProgress(), checkins:getCheckins(), activity:getActivity(),
    titles:getTitles(), practice:getPractice(), review:getReview() };
}

// 批量恢复前先读取原值，某项写入失败时撤回本次已完成的写入。
export function restore(data:ReturnType<typeof snapshot>) {
  const original = new Map<string,string|null>();
  try {
    if (temporary) return false;
    const fields = Object.keys(keys) as Array<keyof typeof keys>;
    const before = fields.map(field => localStorage.getItem(keys[field]));
    fields.forEach((field,i) => {
      const key = keys[field];
      localStorage.setItem(key, JSON.stringify(data[field]));
      original.set(key,before[i]);
    });
    memory.clear();
    return true;
  } catch {
    for (const [key,value] of [...original].reverse()) {
      try {
        if (value === null) localStorage.removeItem(key);
        else localStorage.setItem(key,value);
      } catch { temporary = true; }
    }
    return false;
  }
}
