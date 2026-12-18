import { calendar, countdown, overview, today } from './stats';
import { getActivity, getCheckins, getProgress, isTemporary } from './storage';

export const el = <T extends HTMLElement=HTMLElement>(selector:string) => document.querySelector<T>(selector)!;
export function studyState() {
  const day = today();
  const progress = getProgress();
  const plan = overview(progress);
  const history = calendar(getCheckins(),getActivity(),day);
  const timer = el('#countdown');
  timer.textContent = countdown(timer.dataset.date || null, day);
  el('#streak').textContent = String(history.streak);
  el('#days').textContent = String(history.total);
  return {day, progress, plan, history};
}

export function sync(render:()=>void) {
  let current = today();
  const refresh = () => {
    current = today();
    render();
    el('#study-warning').hidden = !isTemporary();
  };
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', refresh);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  window.setInterval(() => { if (today() !== current) refresh(); },15000);
  refresh();
  return refresh;
}
