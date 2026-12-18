import { z } from 'zod';
import raw from './exam.json';

// 个人目标与资料出处独立于原始考情字段，不能把报名年份当作目标年份。
export const targetYear = 2029;
export const sources = {
  reviewed: '2026-12-13',
  paper: {
    year: 2026,
    url: 'https://www.zjielts.com/newsinfo/8902862.html',
    label: '湛江雅托 · 高数大纲与试卷结构',
  },
  rules: {
    year: 2027,
    url: 'https://www.gdpnc.edu.cn/2026/1208/c310a46282/page.htm',
    label: '广东省普通专升本招生工作规定（高校转载）',
  },
  book: {
    url: 'https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=6a060101e119ac9729026246',
    label: '高等教育出版社 · 第八版上册',
  },
  authority: 'https://eea.gd.gov.cn/',
} as const;

const positive = z.number().int().positive();
const words = z.string().trim().min(1);
const question = z.object({
  type: z.enum(['单项选择题', '填空题', '计算题', '综合题']),
  count: positive,
  pointsEach: positive.nullable(),
  total: positive,
}).strict().superRefine((row, ctx) => {
  if (row.pointsEach === null) {
    if (row.type !== '综合题') {
      ctx.addIssue({ code: 'custom', path: ['pointsEach'], message: '请填写每题分值' });
    }
  } else if (row.count * row.pointsEach !== row.total) {
    ctx.addIssue({ code: 'custom', path: ['total'], message: row.type + '的题数乘每题分值应等于小计' });
  }
}).readonly();

const milestone = z.object({
  event: words,
  date: z.string().date().startsWith(sources.rules.year + '-', '日期与招生规定年份不符'),
  note: words,
}).strict().readonly();

export const examSchema = z.object({
  subject: words,
  fullScore: z.literal(100),
  durationMinutes: positive,
  questionTypes: z.array(question).length(4, '应有四类题型')
    .refine(rows => new Set(rows.map(row => row.type)).size === rows.length, '题型不能重复')
    .refine(rows => rows.reduce((sum, row) => sum + row.total, 0) === 100, '四类题型合计应为 100 分')
    .readonly(),
  modules: z.array(words).length(12, '应有 12 个模块')
    .refine(names => new Set(names).size === names.length, '模块名称不能重复').readonly(),
  reference: words,
  examDate: z.string().date().startsWith(targetYear + '-', '考试日期须匹配目标年份').nullable(),
  examDateNote: words,
  timeline: z.array(milestone).min(1)
    .refine(rows => rows.every((row, i) => i === 0 || row.date >= rows[i - 1].date), '时间节点应按先后顺序排列')
    .readonly(),
}).strict().readonly();

export type ExamData = z.infer<typeof examSchema>;

export function getExamData(): ExamData {
  return examSchema.parse(raw);
}
