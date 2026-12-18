export interface ResponseItem { slug: string; chosen: number; answer: number }
export interface Mistake {
  slug: string;
  wrongCount: number;
  lastWrongAt: string;
  chosen: number;
  reason?: string;
}

export function draw<T>(pool: readonly T[], random = Math.random) {
  const items = [...pool];
  const size = Math.min(5, items.length);
  for (let i=0; i<size; i++) {
    const j = i + Math.floor(random() * (items.length-i));
    [items[i],items[j]] = [items[j],items[i]];
  }
  return items.slice(0, size);
}

export function grade(items: ResponseItem[], saved: Mistake[], now: string, retry = false) {
  const wrong = new Map(saved.map(m => [m.slug, m]));
  const results = items.map(({slug, chosen, answer}) => {
    const previous = wrong.get(slug);
    const count = previous?.wrongCount ?? 0;
    const correct = chosen === answer;
    if (!correct) {
      wrong.set(slug, { ...previous, slug, chosen, lastWrongAt: now, wrongCount: count + 1 });
    }
    return { correct, remind: retry && correct && count >= 2 };
  });
  return { results, correct: results.filter(r => r.correct).length, wrong: [...wrong.values()] };
}
