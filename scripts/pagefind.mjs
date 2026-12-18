import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export default function searchIndex() {
  return {
    name: 'qingxi-math-search',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const pagefind = await import('pagefind');
        const records = JSON.parse(await readFile(new URL('search/catalog.json', dir), 'utf8'));
        try {
          const { index, errors } = await pagefind.createIndex();
          if (!index || errors.length) throw new Error(errors.join('\n'));
          for (const { title, description, content, kind, url } of records) {
            const { errors } = await index.addCustomRecord({
              url,
              language: 'zh',
              content: [title, description, content].join('\n'),
              meta: { title, description, kind },
              filters: { kind: [kind] },
            });
            if (errors.length) throw new Error(url + '\n' + errors.join('\n'));
          }
          const { errors: writeErrors } = await index.writeFiles({
            outputPath: fileURLToPath(new URL('pagefind/', dir)),
          });
          if (writeErrors.length) throw new Error(writeErrors.join('\n'));
          logger.info('已收录 ' + records.length + ' 条中文搜索记录');
        } finally {
          await pagefind.close();
        }
      },
    },
  };
}
