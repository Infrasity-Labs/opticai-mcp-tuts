import type { LucideIcon } from 'lucide-react';
import { Plug, Eye, Target, Swords, MessagesSquare, ClipboardCheck } from 'lucide-react';

export interface Category {
  key: string;
  label: string;
  blurb: string;
  icon: LucideIcon;
  /** OKLCH hue for the card cover tint. */
  hue: number;
}

/** Display order of the hub filters and sections. Tutorial frontmatter `category` must match a key. */
export const categories: Category[] = [
  { key: 'getting-started', label: 'Get started', blurb: 'Connect Claude to Optic and make your first call.', icon: Plug, hue: 250 },
  { key: 'visibility', label: 'AI visibility', blurb: 'Read how often AI engines cite you, and where.', icon: Eye, hue: 265 },
  { key: 'prompts', label: 'Prompts & clusters', blurb: 'Find weak prompts, dig into one, and track new ones.', icon: Target, hue: 290 },
  { key: 'competitors', label: 'Competitors & sources', blurb: 'See who is cited instead of you and what gets cited.', icon: Swords, hue: 20 },
  { key: 'community', label: 'Reddit & tracked pages', blurb: 'Reddit threads and Google AI Overviews for your pages.', icon: MessagesSquare, hue: 45 },
  { key: 'audit', label: 'Audit & act', blurb: 'Audit a page and turn gaps into a content backlog.', icon: ClipboardCheck, hue: 160 },
];

export const categoryByKey = new Map(categories.map((c) => [c.key, c]));
