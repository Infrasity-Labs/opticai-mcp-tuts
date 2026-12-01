import Link from 'next/link';
import { categoryByKey } from '@/lib/categories';
import { toolLabel } from './chat';

export interface TutorialSummary {
  slug: string;
  title: string;
  description: string;
  category: string;
  time: string;
  tools: string[];
  /** First message the reader sends Claude, and Claude's first sentence back; shown in the thumbnail. */
  prompt: string;
  reply: string;
}

/** Card with a thumbnail of the tutorial's first Claude exchange, a category/time label and the title. */
export function TutorialCard({ t }: { t: TutorialSummary }) {
  const cat = categoryByKey.get(t.category)!;
  return (
    <Link href={`/${t.slug}`} className="ot-card">
      <div className="ot-thumb" aria-hidden>
        <div className="ot-thumb-win">
          <p className="ot-thumb-ask">{t.prompt}</p>
          <p className="ot-thumb-tool">{toolLabel(t.tools[0])} ›</p>
          <p className="ot-thumb-reply">{t.reply}</p>
        </div>
      </div>
      <p className="ot-card-meta">
        {cat.label} · {t.time}
      </p>
      <h3 className="ot-card-title">{t.title}</h3>
    </Link>
  );
}
