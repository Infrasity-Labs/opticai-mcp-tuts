import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { docs } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { categories } from './categories';
import { toolByName } from './tools';

export const source = loader({
  baseUrl: '/',
  source: docs.toFumadocsSource(),
});

export type TutorialPage = (typeof source)['$inferPage'];

/** All tutorials, ordered by category then `order`. Throws on unknown category/tool so a typo fails the build. */
export function getTutorials(): TutorialPage[] {
  const catIndex = new Map(categories.map((c, i) => [c.key, i]));
  const pages = source.getPages();
  for (const p of pages) {
    if (!catIndex.has(p.data.category)) throw new Error(`${p.url}: unknown category "${p.data.category}"`);
    for (const t of p.data.tools) {
      if (!toolByName.has(t)) throw new Error(`${p.url}: unknown tool "${t}"`);
    }
  }
  return [...pages].sort(
    (a, b) =>
      catIndex.get(a.data.category)! - catIndex.get(b.data.category)! || a.data.order - b.data.order,
  );
}

function stripInline(t: string): string {
  return t.replace(/\*\*|`/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ').trim();
}

/**
 * Text for a card thumbnail, read from the tutorial itself: the first message in its first <Ask>
 * and the first plain paragraph of the first <Reply>.
 */
export function getThumbText(slug: string): { prompt: string; reply: string } {
  const raw = readFileSync(join(process.cwd(), 'content/docs', `${slug}.mdx`), 'utf8');
  const ask = raw.match(/<Ask>([\s\S]*?)<\/Ask>/);
  const reply = raw.match(/<Reply[^>]*>([\s\S]*?)<\/Reply>/);
  if (!ask || !reply) throw new Error(`${slug}: needs an <Ask> and a <Reply> for the card thumbnail`);
  const para = reply[1]
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .find((b) => b && !/^[|#>\-*\d]/.test(b));
  if (!para) throw new Error(`${slug}: first <Reply> has no plain paragraph`);
  return { prompt: stripInline(ask[1]), reply: stripInline(para) };
}
