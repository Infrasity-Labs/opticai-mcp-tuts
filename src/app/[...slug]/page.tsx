import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ChevronRight, Clock } from 'lucide-react';
import { DocsBody } from 'fumadocs-ui/page';
import { getTutorials, source } from '@/lib/source';
import { categoryByKey } from '@/lib/categories';
import { getMDXComponents } from '@/mdx-components';
import { ToolChip } from '@/components/tool-chip';
import { ArticleToc } from '@/components/article-toc';

export default async function Page(props: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await props.params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const MDXContent = page.data.body;
  const cat = categoryByKey.get(page.data.category)!;
  const all = getTutorials();
  const idx = all.findIndex((p) => p.url === page.url);
  const next = all[idx + 1];

  return (
    <main className="ot-wrap ot-article-layout">
      <article className="min-w-0">
        <nav aria-label="Breadcrumb" className="ot-crumbs">
          <Link href="/">Tutorials</Link>
          <ChevronRight className="size-3.5" aria-hidden />
          <Link href="/">{cat.label}</Link>
        </nav>

        <h1 className="ot-title">{page.data.title}</h1>
        {page.data.description ? <p className="ot-lede">{page.data.description}</p> : null}

        <div className="ot-meta">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden />
            {page.data.time}
          </span>
          <span className="ot-meta-sep" aria-hidden />
          <span className="ot-meta-label">Tools used</span>
          <span className="flex flex-wrap gap-1.5">
            {page.data.tools.map((t) => (
              <ToolChip key={t} name={t} showAccess />
            ))}
          </span>
        </div>

        <DocsBody className="ot-body">
          <MDXContent components={getMDXComponents()} />
        </DocsBody>

        {next ? (
          <Link href={next.url} className="ot-next">
            <span>
              <small>Next tutorial</small>
              <strong>{next.data.title}</strong>
            </span>
            <ArrowRight className="size-5 shrink-0" aria-hidden />
          </Link>
        ) : null}
      </article>
      <aside className="ot-aside">
        <ArticleToc toc={page.data.toc} />
      </aside>
    </main>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await props.params;
  const page = source.getPage(slug);
  if (!page) notFound();
  return { title: page.data.title, description: page.data.description };
}
