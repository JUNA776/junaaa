import { sitePath } from './paths';
import { getCollection } from 'astro:content';
import { modules, getCards } from './knowledge';

// 路径锚点和模块顺序分离，调整课程序号后仍可沿用链接。
const anchors = new Map([
  [modules[0], 'limits'], [modules[1], 'derivatives'], [modules[3], 'integrals'],
  [modules[4], 'definite-integrals'],
]);

export const formulaURL = (id:string) => sitePath('/formulas/#formula-' + id);

export async function formulaGroups() {
  const formulas = await getCollection('formulas');
  const cards = await getCards();
  const orders = new Set<string>();
  for (const { id, data, body } of formulas) {
    const key = data.module + ':' + data.order;
    if (!body?.trim()) throw new Error(id + ' 缺少公式例子');
    if (orders.has(key)) throw new Error(id + ' 在模块中排序重复');
    orders.add(key);
    if (data.card && !cards.some(c=>c.id===data.card && c.data.module===data.module)) {
      throw new Error(id + ' 请关联同一模块中的有效知识卡');
    }
  }
  return modules.map((name,index)=>({
    name, anchor:anchors.get(name) ?? 'module-'+(index+1),
    entries:formulas.filter(e=>e.data.module===name).sort((a,b)=>a.data.order-b.data.order),
  })).filter(group=>group.entries.length);
}
