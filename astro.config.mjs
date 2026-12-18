import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import sitemap from '@astrojs/sitemap';
import searchIndex from './scripts/pagefind.mjs';

const deployment = new URL(process.env.SITE_URL || 'http://127.0.0.1:4321/');
const base = deployment.pathname.replace(/\/+$/, '') + '/';

// Markdown 内的链接与 Astro 模板使用相同的部署目录。保留外链与本页锚点。
function projectLinks() {
  function visit(node) {
    if (['link', 'definition', 'image'].includes(node.type) && /^\/(?!\/)/.test(node.url)) {
      node.url = base + node.url.slice(1);
    }
    node.children?.forEach(visit);
  }
  return visit;
}
const excluded = new Set(['/search/', '/404/', '/404.html', '/progress/', '/wrongbook/', '/math-demo']);

export default defineConfig({
  output: 'static',
  site: deployment.origin,
  base,
  markdown: {
    remarkPlugins: [remarkMath, projectLinks],
    rehypePlugins: [rehypeKatex],
  },
  vite: {
    plugins: [tailwindcss()],
    // 备份校验在浏览器中按需加载，直接使用 Zod 的 ESM 入口。
    optimizeDeps: { exclude: ['zod'] },
  },
  devToolbar: { enabled: false },
  integrations: [sitemap({
    filter: (url) => !excluded.has(new URL(url).pathname.slice(base.length - 1)),
  }), searchIndex(), {
    name: 'qingxi-math-preview',
    hooks: {
      'astro:config:setup'({ command, injectRoute }) {
        if (command === 'dev') {
          injectRoute({ pattern: '/math-demo', entrypoint: './src/pages/tangent.astro' });
        }
      },
    },
  }],
});
