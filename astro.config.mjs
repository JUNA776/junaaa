import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import sitemap from '@astrojs/sitemap';
import searchIndex from './scripts/pagefind.mjs';

const site = process.env.SITE_URL || 'http://127.0.0.1:4321';
const excluded = new Set(['/search/', '/404/', '/404.html', '/progress/', '/wrongbook/', '/math-demo']);

export default defineConfig({
  output: 'static',
  site,
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  vite: {
    plugins: [tailwindcss()],
    // 备份校验在浏览器中按需加载，直接使用 Zod 的 ESM 入口。
    optimizeDeps: { exclude: ['zod'] },
  },
  devToolbar: { enabled: false },
  integrations: [sitemap({
    filter: (url) => !excluded.has(new URL(url).pathname),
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
