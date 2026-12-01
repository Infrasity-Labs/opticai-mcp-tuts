import { getThumbText, getTutorials } from '@/lib/source';
import { TutorialBrowser } from '@/components/tutorial-browser';

export default function Home() {
  const tutorials = getTutorials().map((p) => ({
    slug: p.slugs.join('/'),
    title: p.data.title,
    description: p.data.description ?? '',
    category: p.data.category,
    time: p.data.time,
    tools: p.data.tools,
    ...getThumbText(p.slugs.join('/')),
  }));
  return (
    <main>
      <TutorialBrowser tutorials={tutorials} />
    </main>
  );
}
