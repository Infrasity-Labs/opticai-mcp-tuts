'use client';

import { TOCProvider } from 'fumadocs-ui/components/toc';
import { TOCItem, TOCItems } from 'fumadocs-ui/components/toc/clerk';
import type { TOCItemType } from 'fumadocs-core/toc';

export function ArticleToc({ toc }: { toc: TOCItemType[] }) {
  if (toc.length === 0) return null;
  return (
    <TOCProvider toc={toc}>
      <nav aria-label="On this page" className="ot-toc">
        <p className="ot-toc-title">On this page</p>
        <TOCItems>
          {toc.map((item) => (
            <TOCItem key={item.url} item={item} />
          ))}
        </TOCItems>
      </nav>
    </TOCProvider>
  );
}
