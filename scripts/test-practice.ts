import assert from 'node:assert/strict';
import test from 'node:test';
import {draw, grade} from '../src/lib/grading';
import {getPractice,setPractice,getProgress,setProgress,clearPractice,getCheckins,setCheckins,isTemporary} from '../src/lib/storage';

test('随机抽题不重复、不修改题库、题数不足时按实际数量返回', () => {
  const pool = [1,2,3,4,5,6,7];
  const sample = draw(pool, () => 0.9);
  assert.equal(new Set(sample).size,5);
  assert.deepEqual(pool,[1,2,3,4,5,6,7]);
  assert.deepEqual(draw([1]),[1]);
  assert.deepEqual(draw([]),[]);
});

test('按零起始选项判分，错题累计，重做正确仅提示，不移除', () => {
  const fail = {slug:'demo',chosen:0,answer:1};
  const pass = {...fail,chosen:1};
  const first = grade([fail,{...pass,slug:'other'}],[],'day1');
  assert.equal(first.correct,1);
  assert.deepEqual(first.wrong,[{slug:'demo',wrongCount:1,chosen:0,lastWrongAt:'day1'}]);
  assert.equal(grade([pass],first.wrong,'day2',true).results[0].remind,false);
  const second = grade([{...fail,chosen:3}],first.wrong,'day2',true);
  assert.equal(first.wrong[0].wrongCount,1);
  assert.equal(second.wrong[0].chosen,3);
  assert.equal(second.wrong[0].lastWrongAt,'day2');
  assert.equal(second.wrong[0].wrongCount,2);
  const last = grade([pass],second.wrong,'day3',true);
  assert.deepEqual(last.wrong,second.wrong);
  assert.equal(last.results[0].remind,true);
  assert.equal(grade([pass],second.wrong,'day3').results[0].remind,false);
});

test('清空练习时保留进度和打卡，不能写入时降级为临时记录', () => {
  const mock = new Map<string,string>();
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    getItem:(k:string) => mock.get(k),setItem:(k:string,v:string) => mock.set(k,v)
  }});
  setProgress({review:true});
  setCheckins(['2026-12-13','2026-12-13']);
  setPractice({total:1,correct:1,wrong:[]});
  assert.equal(getPractice().total,1);
  clearPractice();
  assert.equal(getPractice().total,0);
  assert.deepEqual(getProgress(),{review:true});
  assert.deepEqual(getCheckins(),['2026-12-13']);
  assert.equal(isTemporary(),false);
  Object.defineProperty(globalThis,'localStorage',{get(){throw new Error('blocked')}});
  assert.equal(setPractice({total:2,correct:1,wrong:[]}),false);
  assert.equal(getPractice().total,2);
  assert.equal(isTemporary(),true);
});
