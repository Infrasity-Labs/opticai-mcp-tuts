import { defineConfig, defineDocs, frontmatterSchema, metaSchema } from 'fumadocs-mdx/config';
import { z } from 'zod';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: frontmatterSchema.extend({
      /** Category key from src/lib/categories.ts. */
      category: z.string(),
      /** Sort position inside the category on the hub page. */
      order: z.number(),
      /** Reading + doing time, e.g. "5 min". */
      time: z.string(),
      /** MCP tool names the tutorial exercises (all must exist in src/lib/tools.ts). */
      tools: z.array(z.string()).min(1),
    }),
  },
  meta: { schema: metaSchema },
});

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      themes: { light: 'github-light', dark: 'github-dark-default' },
    },
  },
});
