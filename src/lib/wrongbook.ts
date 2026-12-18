import { clearPractice, getPractice, isTemporary, setPractice } from './storage';

const list = document.querySelector<HTMLElement>('#mistakes')!;
const status = document.querySelector<HTMLElement>('#book-status')!;
const summary = document.querySelector<HTMLElement>('#summary')!;
const clear = document.querySelector<HTMLButtonElement>('#clear')!;
const bank = new Map(Array.from(document.querySelectorAll<HTMLTemplateElement>('template[data-slug]'),
  t => [t.dataset.slug!,t]));
const format = new Intl.DateTimeFormat('zh-CN',{dateStyle:'medium',timeStyle:'short'});

function warning() {
  document.querySelector<HTMLElement>('#storage-warning')!.hidden = !isTemporary();
}

function renderBook() {
  const saved = getPractice();
  list.replaceChildren();
  warning();
  summary.textContent = '错题 '+saved.wrong.length+' 道　·　累计作答 '+saved.total+' 次，答对 '+saved.correct+' 次';
  document.querySelector<HTMLElement>('#empty')!.hidden = saved.wrong.length > 0;
  clear.disabled = !saved.wrong.length && !saved.total;
  const groups = new Map<string, HTMLElement>();
  for (const record of saved.wrong.sort((a,b) => Date.parse(b.lastWrongAt)-Date.parse(a.lastWrongAt))) {
    const template = bank.get(record.slug);
    if (!template) {
      const note = document.createElement('p');
      note.textContent = '有一道题已从题库下架。';
      list.append(note);
      continue;
    }
    const module = template.dataset.module!;
    if (!groups.has(module)) {
      const group = document.createElement('section');
      const heading = document.createElement('h2');
      heading.textContent = module;
      group.append(heading);
      list.append(group);
      groups.set(module, group);
    }
    const item = template.content.firstElementChild!.cloneNode(true) as HTMLElement;
    item.querySelector('.ordinal')!.textContent = '错过 '+record.wrongCount+' 次';
    item.querySelector('.history')!.textContent = '最近答错于 '+format.format(new Date(record.lastWrongAt))+
      '，当时选了 '+'ABCD'[record.chosen]+'。';
    const reason = item.querySelector('select')!;
    reason.value = record.reason ?? '';
    reason.onchange = () => {
      const data = getPractice();
      const target = data.wrong.find(m => m.slug === record.slug);
      if (!target) return renderBook();
      target.reason = reason.value;
      status.textContent = setPractice(data) ? '已更新错因。' : '错因仅在本页有效。';
      warning();
    };
    item.querySelector<HTMLButtonElement>('.remove')!.onclick = () => {
      if (!confirm('确定移出这道题？这会删除它的错误次数与错因，累计作答次数将保留。')) return;
      const data = getPractice();
      data.wrong = data.wrong.filter(m => m.slug !== record.slug);
      status.textContent = setPractice(data) ? '已移出错题本。' : '仅在本页移出，未写入浏览器。';
      renderBook();
      summary.focus();
    };
    groups.get(module)!.append(item);
  }
}
clear.onclick = () => {
  if (!confirm('将清空所有练习统计、错题与错因，保留知识卡收藏、主题和打卡。继续吗？')) return;
  if (!confirm('清空后无法恢复。确定清空练习数据吗？')) return;
  status.textContent = clearPractice() ? '练习数据已清空。' : '浏览器无法保存更改，原记录可能仍在。';
  renderBook();
  summary.focus();
};
renderBook();
window.addEventListener('pageshow', e => { if (e.persisted) renderBook(); });
window.addEventListener('storage', renderBook);
