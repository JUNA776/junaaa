"""核对静态站点在 SITE_URL 指定的目录中是否可以独立发布。仅使用标准库。"""
import json
import os
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

root = Path(__file__).resolve().parents[1] / 'dist'
site = urlsplit(os.environ.get('SITE_URL', 'http://127.0.0.1:4321').rstrip('/') + '/')
site = site._replace(netloc=site.netloc.lower())
base = site.geturl()
files = {file.relative_to(root).as_posix() for file in root.rglob('*') if file.is_file()}
pages = {}
links = []


def check(ok, message):
    if not ok:
        raise ValueError(message)


def read(path):
    return (root / path).read_text(encoding='utf-8')


class Page(HTMLParser):
    def __init__(self, name):
        super().__init__()
        self.name = name
        self.ids = set()
        self.canonical = None
        self.noindex = False
        self.feed(read(name))

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if 'id' in attr:
            self.ids.add(attr['id'])
        # 学习路径用片段切换模块和收藏筛选，脚本通过 data-filter 接收这些值。
        if self.name == 'learn/index.html' and 'data-filter' in attr:
            self.ids.add(attr['data-filter'])
        if attr.get('rel') == 'canonical':
            self.canonical = attr['href']
        if attr.get('name') == 'robots':
            self.noindex = 'noindex' in attr.get('content', '')
        if attr.get('property') == 'og:image':
            links.append((self.name, attr['content']))
        for key in ('href', 'src', 'action'):
            if attr.get(key):
                links.append((self.name, attr[key]))
        check('katex-error' not in attr.get('class', '').split(), f'{self.name} 公式渲染失败')


check({'index.html', '404.html', 'pagefind/pagefind.js', 'mark.svg'} <= files, '缺少页面或索引')
for name in files:
    check(not name.startswith(('math-demo', 'docs/', '.local/', '.git/', '.env'))
          and '内容复核清单' not in name, f'不应发布 {name}')
    if name.endswith('.html'):
        pages[name] = Page(name)
    elif name.endswith('.css'):
        for asset in re.findall(r'url\(["\']?([^"\')]+)', read(name)):
            if not asset.startswith('data:'):
                links.append((name, asset))

catalog = json.loads(read('search/catalog.json'))
check(len({r['url'] for r in catalog}) == len(catalog) > 0, '搜索目录为空或地址重复')
links.extend(('search/catalog.json', r['url']) for r in catalog)

expected = set()
for name, page in pages.items():
    if not page.noindex:
        target = urljoin(base, name.removesuffix('index.html'))
        check(page.canonical == target, f'{name} canonical 应为 {target}')
        expected.add(target)
index = ElementTree.parse(root / 'sitemap-index.xml')
sitemap = set()
for element in index.findall('.//{*}loc'):
    check(element.text.startswith(base), f'站点地图地址有误 {element.text}')
    xml = ElementTree.parse(root / element.text[len(base):])
    sitemap.update(e.text for e in xml.findall('.//{*}loc'))
check(sitemap == expected, f'站点地图与可索引页面不一致 {sitemap ^ expected}')
check(f'Sitemap: {base}sitemap-index.xml' in read('robots.txt'), 'robots.txt 站点地图地址有误')
rss = ElementTree.parse(root / 'rss.xml')
check(rss.findtext('channel/link') == base, 'RSS 首页地址有误')
items = [e.text for e in rss.findall('channel/item/link')]
articles = {url for url in expected if re.match(r'^(learn|guide)/.+/', url[len(base):])}
check(len(items) == len(articles) and set(items) == articles, 'RSS 与课程或指南详情页不一致')

for source, href in links:
    dest = urlsplit(urljoin(urljoin(base, source), href))
    if dest.netloc != site.netloc:
        check(dest.hostname not in ('localhost', '127.0.0.1'), f'{source} 含本机地址 {href}')
        continue
    check(dest.path.startswith(site.path), f'{source} 链接超出项目目录 {href}')
    target = unquote(dest.path[len(site.path):])
    if not target or target.endswith('/'):
        target += 'index.html'
    check(target in files, f'{source} 的目标不存在 {href}')
    if dest.fragment and target in pages:
        check(unquote(dest.fragment) in pages[target].ids, f'{source} 的锚点不存在 {href}')

print(f'Pages OK · {base} · {len(pages)} 页 · {len(links)} 个链接和资源 · {len(catalog)} 条搜索记录')
