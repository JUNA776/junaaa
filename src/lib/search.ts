import { sitePath } from './paths';
import { searchLabels, type SearchDocument, type SearchKind } from './search-types';

interface SearchHit {
  url: string;
  title: string;
  description: string;
  kind: SearchKind;
}

interface Pagefind {
  options(options: { baseUrl: string }): Promise<void>;
  search(query: string, options?: { filters: { kind: SearchKind } }): Promise<{
    results: Array<{ data: () => Promise<{ url: string; meta: Omit<SearchHit, 'url'> }> }>;
  }>;
}

const form = document.querySelector<HTMLFormElement>('#search-form')!;
const input = document.querySelector<HTMLInputElement>('#query')!;
const select = document.querySelector<HTMLSelectElement>('#kind')!;
const status = document.querySelector<HTMLParagraphElement>('#search-status')!;
const list = document.querySelector<HTMLOListElement>('#search-results')!;
const more = document.querySelector<HTMLButtonElement>('#search-more')!;
const batchSize = 12;
const normalize = (value: string) => value.normalize('NFKC').toLowerCase();
let pagefind: Promise<Pagefind> | undefined;
let catalog: Promise<SearchDocument[]> | undefined;
let pending: Array<() => Promise<SearchHit>> = [];
let request = 0;
let timer = 0;

async function searchCatalog(query: string, kind?: SearchKind) {
  catalog ??= fetch(sitePath('/search/catalog.json')).then(response => {
    if (!response.ok) throw new Error('无法读取索引');
    return response.json() as Promise<SearchDocument[]>;
  }).catch(error => {
    catalog = undefined;
    throw error;
  });
  const terms = normalize(query).split(/\s+/);
  const matches = (await catalog).flatMap(record => {
    if (kind && record.kind !== kind) return [];
    const title = normalize(record.title);
    const description = normalize(record.description);
    const content = normalize(record.content);
    const scores = terms.map(term => title.includes(term) ? 8 : description.includes(term) ? 3 : content.includes(term) ? 1 : 0);
    if (scores.includes(0)) return [];
    return [{ record, score: scores.reduce<number>((sum, score) => sum + score, 0) }];
  });
  return matches.sort((a, b) => b.score - a.score).map(({ record }) => async () => record);
}

async function find(query: string, kind?: SearchKind): Promise<Array<() => Promise<SearchHit>>> {
  if (import.meta.env.PROD) {
    try {
      const path = sitePath('/pagefind/pagefind.js');
      // 索引里的链接已含项目路径，只让 Pagefind 推断索引资源的位置。
      pagefind ??= import(/* @vite-ignore */ path).then(async (api: Pagefind) => {
        await api.options({ baseUrl: '/' });
        return api;
      });
      const { results } = await (await pagefind).search(query, kind ? { filters: { kind } } : undefined);
      if (results.length) return results.map(({ data }) => async () => {
        const result = await data();
        return { url: result.url, ...result.meta };
      });
    } catch {
      // 预览服务器缺少索引或浏览器未能加载 WebAssembly 时仍可搜索。
    }
  }
  return searchCatalog(query, kind);
}

function appendHit(hit: SearchHit, query: string) {
  const url = new URL(hit.url, location.origin);
  if (url.origin !== location.origin) return;
  const item = document.createElement('li');
  item.className = 'search-result';
  const link = document.createElement('a');
  link.href = url.pathname + url.search + url.hash;
  const category = document.createElement('span');
  category.className = 'search-category';
  category.textContent = searchLabels[hit.kind];
  const heading = document.createElement('h2');
  const start = hit.title.indexOf(query);
  if (start < 0) {
    heading.textContent = hit.title;
  } else {
    const mark = document.createElement('mark');
    mark.textContent = query;
    heading.append(hit.title.slice(0, start), mark, hit.title.slice(start + query.length));
  }
  const summary = document.createElement('p');
  summary.textContent = hit.description;
  link.append(category, heading, summary);
  item.append(link);
  list.append(item);
}

async function loadBatch(query: string, current: number, moveFocus = false) {
  more.disabled = true;
  const start = list.children.length;
  try {
    const batch = await Promise.all(pending.slice(start, start + batchSize).map(load => load()));
    if (current !== request) return;
    batch.forEach(hit => appendHit(hit, query));
    more.hidden = list.children.length >= pending.length || list.children.length === start;
    if (moveFocus) list.children[start]?.querySelector('a')?.focus();
  } finally {
    if (current === request) more.disabled = false;
  }
}

function showError() {
  status.textContent = '暂时无法加载搜索结果。可以再按一次搜索，或从导航进入学习路径。';
}

async function render(query: string, kind: SearchKind | undefined, current: number) {
  if (!query) {
    status.textContent = '输入关键词，查找指南、知识卡、公式和练习。';
    return;
  }
  status.textContent = '正在搜索…';
  try {
    const matches = await find(query, kind);
    if (current !== request) return;
    pending = matches;
    try {
      await loadBatch(query, current);
    } catch {
      if (current !== request) return;
      const fallback = await searchCatalog(query, kind);
      if (current !== request) return;
      pending = fallback;
      list.replaceChildren();
      await loadBatch(query, current);
    }
    if (current !== request) return;
    status.textContent = pending.length ? '找到 ' + pending.length + ' 条结果' : '没有找到相关内容，试试更短的关键词或切换到全部内容。';
  } catch {
    if (current === request) showError();
  }
}

function schedule(delay: number) {
  window.clearTimeout(timer);
  const current = ++request;
  const query = input.value.trim().slice(0, 80);
  const kind = (select.value || undefined) as SearchKind | undefined;
  const url = new URL(location.href);
  if (query) url.searchParams.set('q', query);
  else url.searchParams.delete('q');
  if (kind) url.searchParams.set('type', kind);
  else url.searchParams.delete('type');
  if (url.href !== location.href) history.replaceState(null, '', url);
  pending = [];
  list.replaceChildren();
  more.hidden = true;
  timer = window.setTimeout(() => void render(query, kind, current), delay);
}

function fromURL() {
  const params = new URLSearchParams(location.search);
  input.value = (params.get('q') ?? '').slice(0, 80);
  const kind = params.get('type');
  select.value = kind && Object.hasOwn(searchLabels, kind) ? kind : '';
  schedule(0);
}

input.addEventListener('input', event => {
  if (!(event as InputEvent).isComposing) schedule(180);
});
input.addEventListener('compositionend', () => schedule(180));
select.addEventListener('change', () => schedule(0));
form.addEventListener('submit', event => {
  event.preventDefault();
  schedule(0);
});
more.addEventListener('click', () => {
  const current = request;
  loadBatch(input.value.trim().slice(0, 80), current, true).catch(() => {
    if (current === request) showError();
  });
});
window.addEventListener('popstate', fromURL);
fromURL();
