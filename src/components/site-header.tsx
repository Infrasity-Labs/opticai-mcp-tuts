import Link from 'next/link';
import { SearchTrigger } from 'fumadocs-ui/layouts/shared/slots/search-trigger';
import { ThemeSwitch } from 'fumadocs-ui/layouts/shared/slots/theme-switch';
import { ArrowUpRight } from 'lucide-react';
import { OpticMark } from './logo';

const docsUrl = process.env.NEXT_PUBLIC_DOCS_URL;

export function SiteHeader() {
  return (
    <header className="ot-header">
      <div className="ot-header-inner">
        <Link href="/" className="ot-brand">
          <OpticMark className="size-6 shrink-0" />
          <span className="font-semibold tracking-[-0.02em]">Optic</span>
          <span className="text-fd-muted-foreground">Tutorials</span>
        </Link>
        <div className="flex items-center gap-1.5">
          {docsUrl ? (
            <a href={docsUrl} className="ot-navlink">
              MCP docs
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          ) : null}
          <SearchTrigger aria-label="Search tutorials" />
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}
