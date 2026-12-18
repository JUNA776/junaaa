import { draw, grade } from './grading';
import { getPractice, isTemporary, setPractice, recordStudy } from './storage';

const bank = Array.from(document.querySelectorAll<HTMLTemplateElement>('template[data-slug]'));
const questions = document.querySelector<HTMLElement>('#questions')!;
const sheet = document.querySelector<HTMLElement>('.sheet')!;
const jumps = document.querySelector<HTMLElement>('#jumps')!;
const round = document.querySelector<HTMLElement>('#round')!;
const info = document.querySelector<HTMLElement>('#round-info')!;
const status = document.querySelector<HTMLElement>('#notice')!;
const answered = document.querySelector<HTMLElement>('#answered')!;
const action = document.querySelector<HTMLButtonElement>('#submit')!;
const endAction = document.querySelector<HTMLButtonElement>('#end-action')!;
const moduleSelect = document.querySelector<HTMLSelectElement>('[name=module]')!;
const card = document.querySelector<HTMLSelectElement>('[name=card]')!;
const level = document.querySelector<HTMLSelectElement>('[name=difficulty]')!;
const picker = document.querySelector<HTMLElement>('.picker')!;
const params = new URLSearchParams(location.search);
const retry = bank.find(t => t.dataset.slug === params.get('redo'));
const single = retry ?? bank.find(t => t.dataset.slug === params.get('question'));
let marked = false;
let dirty = false;
let current: HTMLTemplateElement[] = [];

function showStorage() {
  document.querySelector('#wrong-count')!.textContent = String(getPractice().wrong.length);
  document.querySelector<HTMLElement>('#storage-warning')!.hidden = !isTemporary();
}

function showProgress() {
  let done = 0;
  for (const [i, question] of Array.from(questions.children).entries()) {
    const picked = !!question.querySelector('input:checked');
    if (picked) {
      done++;
      question.querySelector('.feedback')!.textContent = '';
    }
    jumps.children[i].classList.toggle('picked', picked);
    jumps.children[i].setAttribute('aria-label','第 '+(i+1)+' 题，'+(picked?'已答':'未答'));
  }
  dirty = done > 0;
  answered.textContent = '已答 '+done+' / '+current.length;
  status.textContent = '';
}

function focusQuestion(i: number) {
  const question = questions.children[i] as HTMLElement;
  const target = marked ? question : question.querySelector<HTMLInputElement>('input:checked')
    ?? question.querySelector<HTMLInputElement>('input')!;
  target.focus({preventScroll:true});
  question.scrollIntoView({block:'start'});
}

function loadFilters() {
  for (const select of [moduleSelect, card, level]) {
    select.value = params.get(select.name) ?? '';
    if (!select.value) select.selectedIndex = 0;
  }
}

function start() {
  marked = false;
  if (card.value) moduleSelect.value = card.selectedOptions[0].dataset.module!;
  for (const o of Array.from(card.options)) {
    o.hidden = !!(o.value && moduleSelect.value && o.dataset.module !== moduleSelect.value);
  }
  for (const select of [moduleSelect, card, level]) {
    if (select.value) params.set(select.name, select.value);
    else params.delete(select.name);
  }
  picker.hidden = !!single;
  document.querySelector<HTMLAnchorElement>('#all-practice')!.hidden = !single;
  if (!single) {
    params.delete('redo');
    params.delete('question');
    history.replaceState(null, '', location.pathname + (params.size ? '?' + params : ''));
  }
  const matches = bank.filter(({dataset:d}) =>
    (!moduleSelect.value || d.module === moduleSelect.value) &&
    (!card.value || d.card === card.value) && (!level.value || d.level === level.value));
  current = single ? [single] : draw(matches);
  questions.replaceChildren();
  jumps.replaceChildren();
  current.forEach((template, i) => {
    const item = template.content.firstElementChild!.cloneNode(true) as HTMLElement;
    item.tabIndex = -1;
    item.querySelector('.ordinal')!.textContent = '第 '+(i+1)+' 题';
    questions.append(item);
    const jump = document.createElement('button');
    jump.textContent = String(i+1);
    jump.onclick = () => focusQuestion(i);
    jumps.append(jump);
  });
  round.textContent = retry ? '重做错题' : single ? '单题练习' : '单选练习';
  info.textContent = single ? '独立作答后，再对照解析。' :
    '共匹配 '+matches.length+' 题 · 本组 '+current.length+' 题';
  action.textContent = endAction.textContent = current.length ? '提交答案' : '重置筛选';
  sheet.querySelector<HTMLElement>('.sheet-tip')!.hidden = !current.length;
  sheet.querySelector<HTMLElement>('#to-book')!.hidden = true;
  showProgress();
  if (!current.length) status.textContent = '暂无匹配的练习，请更换难度或知识卡。';
  showStorage();
}

function submit() {
  if (marked || !current.length) {
    if (!current.length) moduleSelect.value = card.value = level.value = '';
    start();
    round.focus();
    round.scrollIntoView({block:'start'});
    return;
  }
  const entries = current.map(({dataset:d}, i) => ({
    slug: d.slug!, answer: Number(d.answer),
    chosen: Number(questions.children[i].querySelector<HTMLInputElement>('input:checked')?.value)
  }));
  const missing = entries.findIndex(item => Number.isNaN(item.chosen));
  if (missing !== -1) {
    const message = '请先完成第 '+(missing+1)+' 题。';
    status.textContent = message;
    questions.children[missing].querySelector('.feedback')!.textContent = message;
    focusQuestion(missing);
    return;
  }

  marked = true;
  dirty = false;
  const saved = getPractice();
  const {results, correct, wrong} = grade(entries, saved.wrong, new Date().toISOString(), !!retry);
  const stored = setPractice({
    total: saved.total + entries.length, correct: saved.correct + correct, wrong
  });
  recordStudy();
  results.forEach((result, i) => {
    const item = questions.children[i];
    const {chosen, answer} = entries[i];
    const verdict = result.correct ? '答对了' : '答错了';
    const jump = jumps.children[i];
    jump.classList.add(result.correct ? 'right' : 'miss');
    jump.textContent = (i+1) + (result.correct ? ' ✓' : ' ×');
    jump.setAttribute('aria-label', '第 '+(i+1)+' 题，'+verdict);
    item.querySelector('fieldset')!.disabled = true;
    const labels = item.querySelectorAll('label');
    if (!result.correct) labels[chosen].classList.add('miss');
    labels[answer].classList.add('right');
    const message = item.querySelector('.feedback')!;
    message.classList.toggle('success', result.correct);
    message.textContent = verdict+' · 你选了 '+ 'ABCD'[chosen] + (result.remind ? '，建议 3 天后再做一次。' : '');
    item.querySelector<HTMLElement>('.solution')!.hidden = false;
  });
  showStorage();
  round.textContent = '答对 '+correct+' / '+entries.length+' 题';
  answered.textContent = '已交卷';
  info.textContent = '点击题号查看解析';
  status.textContent = !stored ? '本次结果未保存，请在本页查看解析。' :
    correct < entries.length ? '已将答错的 '+(entries.length-correct)+' 题记入错题本。' :
    results[0].remind ? '建议 3 天后再做一次。' : retry ? '答对了！题目仍保留在错题本。' : '全部答对了！';
  action.textContent = endAction.textContent = single ? '再做一次' : '再来一组';
  sheet.querySelector<HTMLElement>('.sheet-tip')!.hidden = true;
  sheet.querySelector<HTMLElement>('#to-book')!.hidden = false;
  round.focus();
  round.scrollIntoView({block:'start'});
}

loadFilters();
start();
picker.onchange = e => {
  if (dirty && !confirm('更换筛选会放弃本组未提交的答案。确定更换吗？')) {
    loadFilters();
    return;
  }
  if (e.target === moduleSelect) card.value = '';
  start();
};
questions.onchange = showProgress;
action.onclick = endAction.onclick = submit;
window.addEventListener('beforeunload', e => {
  if (dirty) e.preventDefault();
});
window.addEventListener('pageshow', showStorage);
window.addEventListener('storage', showStorage);
