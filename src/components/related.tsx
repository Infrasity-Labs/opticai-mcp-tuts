import { getThumbText, source } from '@/lib/source';
import { TutorialCard } from './tutorial-card';

/** `<Related slugs={['analyze-a-geo-prompt-using-mcp']} />`: closes a tutorial with cards for other guides. */
export function Related({ slugs }: { slugs: string[] }) {
  const cards = slugs.map((slug) => {
    const page = source.getPage([slug]);
    if (!page) throw new Error(`<Related> unknown tutorial slug "${slug}"`);
    return {
      slug,
      title: page.data.title,
      description: page.data.description ?? '',
      category: page.data.category,
      time: page.data.time,
      tools: page.data.tools,
      ...getThumbText(slug),
    };
  });
  return (
    <section className="ot-related not-prose">
      <p role="heading" aria-level={2} className="ot-related-title">
        Related tutorials
      </p>
      <div className="ot-related-grid">
        {cards.map((t) => (
          <TutorialCard key={t.slug} t={t} />
        ))}
      </div>
    </section>
  );
}
