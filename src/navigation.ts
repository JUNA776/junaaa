import { sitePath } from './lib/paths';
export const navigation = [
  { slug: '', title: '首页' },
  { slug: 'exam', title: '考情' },
  { slug: 'learn', title: '学习路径' },
  { slug: 'guide', title: '指南' },
  { slug: 'practice', title: '题库' },
  { slug: 'plan', title: '计划' },
  { slug: 'formulas', title: '公式' },
];

export const demoURL = sitePath(import.meta.env.DEV ? '/math-demo' : '/tangent/');
