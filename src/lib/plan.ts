import { sitePath } from './paths';
import { getProgress, setProgress, getCheckins, setCheckins, getTitles, setTitles, recordStudy, isTemporary } from './storage';
import { phases, today } from './stats';
import { el, studyState, sync } from './study';

const rows = Array.from(document.querySelectorAll<HTMLElement>('.task-row'));
const sign = el<HTMLButtonElement>('#sign');
const editor = el<HTMLDialogElement>('#task-editor');
const title = el<HTMLInputElement>('#task-title');
const file = el<HTMLInputElement>('#backup-file');
const message = el('#backup-status');
const monthDay = new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric',timeZone:'Asia/Shanghai'});

const refresh = sync(() => {
  const {day,progress,plan,history} = studyState();
  const titles = getTitles();
  el('#stage-label').textContent = plan.active < 0 ? '本轮结束' : '当前阶段 · '+(plan.active+1)+' / '+phases.length;
  el('#stage-title').textContent = phases[plan.active]?.name ?? '本轮任务已完成';
  el('#amount').textContent = plan.done+' / '+plan.total+' 项 · '+plan.percent+'%';
  el<HTMLProgressElement>('#overall').value = plan.done;
  document.querySelectorAll<HTMLElement>('.stage').forEach((stage,i)=>{
    const {done,total} = plan.stages[i];
    const active = i === plan.active;
    stage.classList.toggle('current',active);
    stage.classList.toggle('finished',done===total);
    if (active) stage.setAttribute('aria-current','step');
    else stage.removeAttribute('aria-current');
    stage.querySelector('.stage-badge')!.textContent = active ? '当前阶段' : done===total ? '已完成' : '';
    stage.querySelector('.stage-count')!.textContent = done+' / '+total+' 项';
  });
  const next = el<HTMLAnchorElement>('#next-task');
  next.href = sitePath(plan.next?.link ?? '/progress/');
  next.textContent = '查看学习进度 →';
  for (const row of rows) {
    const id = row.dataset.id!;
    const name = titles[id] || row.dataset.default!;
    row.querySelector('label span')!.textContent = name;
    row.querySelector('input')!.checked = !!progress[id];
    row.querySelector('button')!.setAttribute('aria-label','编辑任务标题，'+name);
    if (id === plan.next?.id) next.textContent = '下一项　'+name+' →';
  }

  el('#date-range').textContent = monthDay.format(new Date(history.dates[0].date))+' 至 '+monthDay.format(new Date(day));
  el('#dates').replaceChildren(...history.dates.map(({date,checked,studied,number},i)=>{
    const item = document.createElement('li');
    if (!i) item.style.gridColumnStart = String(history.startColumn);
    item.classList.toggle('checked',checked);
    item.classList.toggle('studied',studied);
    if (day === date) item.setAttribute('aria-current','date');
    item.textContent = number === 1 ? Number(date.slice(5,7))+'/1' : String(number);
    item.title = date+' '+(checked?'已打卡':studied?'已学习':'无记录');
    item.setAttribute('aria-label',item.title);
    return item;
  }));
  sign.disabled = history.signed;
  sign.textContent = history.signed ? '今天已打卡 ✓' : '今天打卡';
  if (!history.signed) el('#sign-status').textContent = '';
});

sign.onclick = () => {
  const saved = setCheckins([...getCheckins(),today()]);
  el('#sign-status').textContent = saved ? '今日打卡成功。' : '仅在本页打卡。';
  refresh();
};

for (const row of rows) {
  const id = row.dataset.id!;
  const check = row.querySelector('input')!;
  check.onchange = () => {
    setProgress({...getProgress(),[id]:check.checked});
    if (check.checked) recordStudy();
    refresh();
  };
  row.querySelector('button')!.onclick = () => {
    editor.dataset.task = id;
    title.value = row.querySelector('label span')!.textContent!;
    editor.showModal();
    title.select();
  };
}
el('#cancel').onclick = () => editor.close();
editor.querySelector('form')!.onsubmit = e => {
  e.preventDefault();
  const id = editor.dataset.task!;
  const titles = getTitles();
  if (title.value.trim()) titles[id] = title.value.trim();
  else delete titles[id];
  setTitles(titles);
  editor.close();
  refresh();
};

el('#export-data').onclick = async () => {
  try {
    const {downloadBackup} = await import('./backup');
    downloadBackup();
    message.textContent = '已生成备份，请妥善保存 JSON 文件。';
  } catch { message.textContent = '导出失败，请检查本机记录和存储权限。'; }
  refresh();
};
el('#import-data').onclick = () => {
  if (isTemporary()) message.textContent = '暂时无法恢复备份，请检查存储权限后刷新。';
  else file.click();
};
file.onchange = async () => {
  const selected = file.files?.[0];
  if (!selected) return;
  try {
    const {importBackup} = await import('./backup');
    message.textContent = await importBackup(selected);
    el('#sign-status').textContent = '';
  } catch { message.textContent = '无法读取备份，请选择青习高数导出的有效 JSON 文件。原有记录未变。'; }
  file.value = '';
  refresh();
};
