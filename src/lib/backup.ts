import { z } from 'zod';
import { snapshot, restore, isTemporary } from './storage';
import { today } from './stats';

const id = z.string().max(160).regex(/^[a-z0-9][a-z0-9/-]*$/).refine(s=>s!=='constructor');
const days = z.array(z.string().date().refine(d=>d<=today()));
const counter = z.number().int().safe().nonnegative();
const mistake = z.object({
  slug:id, wrongCount:counter.positive(), lastWrongAt:z.string().datetime(),
  chosen:counter.max(3), reason:z.string().max(80).optional(),
}).strict();
const schema = z.object({
  format:z.literal('qingxi.math.v1'),
  exportedAt:z.string().datetime(),
  data:z.object({
    progress:z.record(id,z.boolean()), titles:z.record(id,z.string().trim().min(1).max(80)),
    checkins:days, activity:days, review:z.array(id),
    practice:z.object({ total:counter, correct:counter, wrong:z.array(mistake) }).strict()
      .refine(p => p.correct <= p.total && new Set(p.wrong.map(m=>m.slug)).size === p.wrong.length &&
        p.wrong.reduce((sum,m)=>sum+m.wrongCount,0) <= p.total-p.correct),
  }).strict(),
}).strict();

export function parseBackup(text:string) {
  const {data} = schema.parse(JSON.parse(text));
  return {...data, checkins:[...new Set(data.checkins)], activity:[...new Set(data.activity)],
    review:[...new Set(data.review)]};
}

export function downloadBackup() {
  const backup = schema.parse({format:'qingxi.math.v1',exportedAt:new Date().toISOString(),data:snapshot()});
  if (isTemporary()) throw new Error('本机记录不可用');
  const blob = new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = '青习高数-'+today()+'.json';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}

export async function importBackup(file:File) {
  if (file.size > 5*1024*1024) return '文件超过 5 MB，请选择本站导出的 JSON 文件。';
  const data = parseBackup(await file.text());
  const done = Object.values(data.progress).filter(Boolean).length;
  if (!confirm('备份中有 '+done+' 个已完成任务、'+data.checkins.length+' 天打卡、'+data.practice.wrong.length+
    ' 道错题。导入将覆盖本机计划、学习日历、练习记录和复习书签。确定继续吗？')) return '已取消导入，原有记录未变。';
  return restore(data) ? '已恢复备份。' : '写入失败，请检查浏览器存储权限和剩余空间。';
}
