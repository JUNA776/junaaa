import { sitePath } from './paths';
import { el, studyState, sync } from './study';
import { getPractice } from './storage';
import { moduleStats, weakest, accuracy } from './stats';

const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-module]'));
const names = rows.map(row=>row.dataset.module!);
const index = new Map<string,string>(JSON.parse(el('.weak').dataset.exercises!));

sync(() => {
  const { plan, progress } = studyState();
  const practice = getPractice();
  el('#done').textContent = plan.done+' / '+plan.total;
  el('#accuracy').textContent = accuracy(practice.correct,practice.total);
  el('#practice-count').textContent = '累计作答 '+practice.total+' 次，答对 '+practice.correct+' 次。';
  moduleStats(names,progress).forEach(({done,total,percent},i)=>{
    const row = rows[i];
    const bar = row.querySelector('progress')!;
    bar.hidden = !total;
    bar.value = percent;
    row.querySelector('.score')!.textContent = total ? done+'/'+total+' · '+percent+'%' : '未安排';
    row.classList.toggle('scheduled',!!total);
  });
  const ranking = weakest(practice.wrong,index);
  el('#no-wrong').hidden = !!ranking.length;
  el('#weak-list').replaceChildren(...ranking.map(({name,count})=>{
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.textContent = name;
    link.href = sitePath('/practice/?module=' + encodeURIComponent(name));
    link.title = '练习这个模块';
    item.append(link,count+' 道');
    return item;
  }));
});
