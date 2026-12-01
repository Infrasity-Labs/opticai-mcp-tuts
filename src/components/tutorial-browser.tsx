'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { categories } from '@/lib/categories';
import { TutorialCard, type TutorialSummary } from './tutorial-card';

export function TutorialBrowser({ tutorials }: { tutorials: TutorialSummary[] }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('all');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tutorials.filter(
      (t) =>
        (active === 'all' || t.category === active) &&
        (!q ||
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tools.some((x) => x.includes(q))),
    );
  }, [tutorials, query, active]);

  return (
    <>
      <section className="ot-hero">
        <div className="ot-hero-inner">
          <h1 className="ot-hero-title">
            Explore step-by-step tutorials for Optic MCP
          </h1>
          <p className="ot-hero-sub">
            Learn how to read your AI visibility, find weak prompts, track competitors and run
            audits by asking Claude. Every guide shows the real conversation, one step at a time.
          </p>
          <label className="ot-search">
            <Search className="size-[18px] shrink-0 text-fd-muted-foreground" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tutorials or tool names..."
              aria-label="Search tutorials"
            />
          </label>
        </div>
      </section>

      <section className="ot-wrap pb-28">
        <div className="ot-filters" role="tablist" aria-label="Categories">
          <button
            type="button"
            role="tab"
            aria-selected={active === 'all'}
            data-active={active === 'all'}
            className="ot-filter"
            onClick={() => setActive('all')}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.key}
              type="button"
              role="tab"
              aria-selected={active === c.key}
              data-active={active === c.key}
              className="ot-filter"
              onClick={() => setActive(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="py-24 text-center text-fd-muted-foreground">
            No tutorials match &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <ul className="ot-grid">
            {visible.map((t) => (
              <li key={t.slug}>
                <TutorialCard t={t} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
