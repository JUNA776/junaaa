import assert from 'node:assert/strict';
import test from 'node:test';
import { sessionPlan, reviewPick } from '../src/lib/guide-advice';
import { tasks, minutes } from '../src/lib/stats';
import type { Mistake } from '../src/lib/grading';

test('指南按可用时间分配学习和练习，不改变任务完成记录', () => {
  const initial = Object.freeze({[tasks[0].id]:true});
  const short = sessionPlan(initial,15);
  assert.equal(short.length,1);
  assert.equal(short[0].task.id,tasks[1].id);
  assert.equal(short[0].partial,true);
  const full = sessionPlan(initial,60);
  assert.deepEqual(full.map(s=>s.task.id),[tasks[1].id,tasks[2].id]);
  assert.ok(full.every(item=>!item.partial));
  assert.equal(sessionPlan(initial,30)[0].spend,30);
});

test('全部可选时长均不超过预算，不拆练习，不跳过未完成的任务', () => {
  for (let done=0; done<=tasks.length; done++) {
    const progress = Object.fromEntries(tasks.slice(0,done).map(t=>[t.id,true]));
    for (const budget of [0,15,30,60]) {
      const steps = sessionPlan(progress,budget);
      assert.ok(steps.reduce((sum,s)=>sum+s.spend,0)<=budget);
      assert.equal(steps.length===0, done===tasks.length || budget===0);
      steps.forEach((s,i) => {
        assert.equal(s.task.id,tasks[done+i].id);
        assert.ok(s.spend>0 && s.spend<=minutes(s.task));
        if (s.partial) assert.ok(s.task.link.startsWith('/learn/'));
      });
    }
  }
});

test('指南推荐重复答错次数最多的可用题，同次数时按最近出错时间选择',()=>{
  const mistake = (slug:string, wrongCount:number, day:number): Mistake => ({
    slug,wrongCount,lastWrongAt:new Date(2025,0,day).toISOString(),chosen:1,
  });
  const wrong = [mistake('old',2,1),mistake('recent',1,6),mistake('gone',8,5),mistake('best',2,3)];
  const source = structuredClone(wrong);
  const available = new Set(['old','recent','best']);
  assert.equal(reviewPick(wrong,available)?.slug,'best');
  assert.deepEqual(wrong,source);
  assert.equal(reviewPick([],available),undefined);
  assert.equal(reviewPick(wrong,new Set()),undefined);
});
