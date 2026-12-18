export const searchLabels = {
  lesson: '知识卡',
  guide: '备考指南',
  formula: '公式',
  exercise: '练习题',
  page: '页面',
} as const;

export type SearchKind = keyof typeof searchLabels;

export interface SearchDocument {
  title: string;
  description: string;
  content: string;
  url: string;
  kind: SearchKind;
}
