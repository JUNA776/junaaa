import { ZodError } from 'zod';
import { getExamData } from '../src/data/exam';

try {
  const data = getExamData();
  console.log(`考情数据校验通过 · ${data.questionTypes.length} 类题型 · ${data.fullScore} 分 · ${data.modules.length} 个模块`);
} catch (error) {
  if (!(error instanceof ZodError)) throw error;
  console.error('请修正 src/data/exam.json 中的以下问题');
  for (const issue of error.issues) console.error(issue.path.join('.'), issue.message);
  process.exitCode = 1;
}
