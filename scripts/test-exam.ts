import assert from 'node:assert/strict';
import { test } from 'node:test';
import { examSchema, getExamData } from '../src/data/exam';
import raw from '../src/data/exam.json';

test('原始数据可读取，嵌套结构只读，未确定的考试日期不推算', () => {
  const data = getExamData();
  assert.deepEqual(data, raw);
  assert.equal(data.examDate, null);
  assert.equal(data.questionTypes.find(q => q.type === '综合题')?.pointsEach, null);
  assert.ok(Object.isFrozen(data) && Object.isFrozen(data.modules) && Object.isFrozen(data.questionTypes[0]));
});

const cases: [string, (data: typeof raw) => void][] = [
  ['总分异常', d => { d.fullScore = 99; }],
  ['综合题小计导致合计错误', d => { d.questionTypes[3].total++; }],
  ['单题分值与小计不符', d => { d.questionTypes[0].pointsEach = 4; }],
  ['漏写每题分值', d => { d.questionTypes[2].pointsEach = null; }],
  ['重复题型', d => { d.questionTypes[1].type = d.questionTypes[0].type; }],
  ['缺少模块', d => { d.modules.pop(); }],
  ['重复模块', d => { d.modules[0] = d.modules[1]; }],
  ['日期不存在', d => { d.timeline[0].date = '2027-02-30'; }],
  ['报名年份混用', d => { d.timeline[0].date = '2026-01-12'; }],
  ['节点倒序', d => { d.timeline.reverse(); }],
];
for (const [label, mutate] of cases) {
  test('拒绝' + label, () => {
    const copy = structuredClone(raw);
    mutate(copy);
    assert.equal(examSchema.safeParse(copy).success, false);
  });
}
test('拒绝把参考年份的日期当作目标年份考试日期', () => {
  assert.equal(examSchema.safeParse({ ...raw, examDate: raw.timeline[0].date }).success, false);
});
