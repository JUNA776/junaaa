import assert from 'node:assert/strict';
import test from 'node:test';
import { accuracy, today, calendar, countdown, overview, tasks, phaseTasks, moduleStats, weakest, validDay } from '../src/lib/stats';
import { getExamData } from '../src/data/exam';
import { parseBackup } from '../src/lib/backup';
import { keys, restore } from '../src/lib/storage';

test('北京时间跨年，倒计时处理未定、未来、当天和已结束',()=>{
  const day = today(new Date('2028-12-31T16:00:00Z'));
  assert.equal(day,'2029-01-01');
  assert.equal(countdown(null,day),'时间待公布');
  assert.equal(countdown('2029-01-03',day),'距考试 2 天');
  assert.equal(countdown(day,day),'今天考试');
  assert.equal(countdown('2028-12-31',day),'考试已结束');
});
test('滚动 30 个自然日，闰日正确且星期一为第一列',()=>{
  const { dates,startColumn,total,streak } = calendar([],[],'2024-03-01');
  assert.equal(dates.length,30);
  assert.equal(dates[0].date,'2024-02-01');
  assert.equal(dates[28].date,'2024-02-29');
  assert.equal(startColumn,4);
  assert.equal(validDay('2025-02-29'),false);
  assert.equal(total,0);
  assert.equal(streak,0);
});
test('日期去重，学习和打卡取并集，连续天数可从昨天延续',()=>{
  const checkins=['2026-12-31','2026-12-31','2026-12-30','2026-12-28','2027-01-03'];
  const state = calendar(checkins,['2026-12-31','2027-01-01','无效'],'2027-01-01');
  assert.equal(state.streak,2);
  assert.equal(state.total,4);
  assert.equal(state.signed,false);
  assert.equal(state.dates[29].studied,true);
  assert.equal(calendar([...checkins,'2027-01-01'],[],'2027-01-01').streak,3);
  assert.equal(calendar(checkins,[],'2027-01-02').streak,0);
});
test('三个阶段按首个未完成任务切换，撤销可退回，过期任务不占进度',()=>{
  assert.equal(phaseTasks.length,3);
  assert.equal(new Set(tasks.map(t=>t.id)).size,tasks.length);
  const progress = Object.fromEntries(phaseTasks[0].map(t=>[t.id,true]));
  assert.equal(overview({archived:true}).done,0);
  assert.equal(overview(progress).active,1);
  assert.equal(overview(progress).next?.id,phaseTasks[1][0].id);
  const done = Object.fromEntries(tasks.map(t=>[t.id,true]));
  assert.equal(overview(done).percent,100);
  assert.equal(overview(done).active,-1);
  done[tasks[0].id]=false;
  assert.equal(overview(done).active,0);
  const modules = moduleStats(getExamData().modules,done);
  assert.equal(modules.reduce((n,m)=>n+m.total,0),tasks.length);
  assert.equal(modules.reduce((n,m)=>n+m.done,0),tasks.length-1);
  assert.equal(accuracy(0,0),'暂无');
  assert.equal(accuracy(2,3),'67%');
});
test('按错题数而非错误次数排序，去重并取前三个有题模块',()=>{
  const names = ['A','C','B','D','B','C','C','B','A','B'];
  const index = new Map(names.map((m,i)=>[String(i),m]));
  const wrong = [...index.keys(),'3','old'].map(slug=>({slug,wrongCount:slug==='3'?99:1,chosen:1,lastWrongAt:'2026-12-12'}));
  assert.deepEqual(weakest(wrong,index),[{name:'B',count:4},{name:'C',count:3},{name:'A',count:2}]);
  assert.deepEqual(weakest([],index),[]);
});

const payload = {format:'qingxi.math.v1',exportedAt:'2026-01-01T00:00:00.000Z',data:{
  progress:{test:true},titles:{test:'学极限'},checkins:['2025-01-02','2025-01-02'],activity:[],
  review:['functions-limits/one-sided-limits'],practice:{total:2,correct:1,wrong:[]}
}};
test('备份往返，拒绝错误版本、无效日期、异常正确数和额外字段',()=>{
  const unpack = (data:unknown) => parseBackup(JSON.stringify(data));
  assert.deepEqual(unpack(payload).checkins,['2025-01-02']);
  assert.throws(()=>unpack({...payload,format:'other'}));
  for(const diff of [{checkins:['2025-02-29']},{practice:{total:1,correct:2,wrong:[]}},{theme:'dark'}]){
    assert.throws(()=>unpack({...payload,data:{...payload.data,...diff}}));
  }
});
test('导入中途写入失败时撤回已写入项，不改主题或其他站点记录',()=>{
  const mock = new Map([[keys.practice,'original'],['other','untouched']]);
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    getItem:(k:string)=>mock.get(k)??null,removeItem:(k:string)=>mock.delete(k),
    setItem:(k:string,v:string)=>{ if(k===keys.activity) throw new Error('quota'); mock.set(k,v); }
  }});
  const before = new Map(mock);
  assert.equal(restore(payload.data),false);
  assert.deepEqual(mock,before);
});
