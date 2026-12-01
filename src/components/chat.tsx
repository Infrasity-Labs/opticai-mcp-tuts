import type { ReactNode } from 'react';
import { ChevronDown, ChevronRight, Share } from 'lucide-react';
import { toolByName } from '@/lib/tools';

/** `get_geo_prompt_detail` -> "Get geo prompt detail", the way Claude Desktop labels a tool call. */
export function toolLabel(name: string): string {
  const s = name.replace(/_/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * A Claude Desktop conversation, rendered in place of screenshots.
 *
 *   <Chat title="Prompt analysis">
 *   <Ask>Show me the GEO overview.</Ask>
 *   <Reply tools={['get_geo_overview']}>
 *   Markdown (paragraphs, lists, tables) goes here.
 *   </Reply>
 *   </Chat>
 */
export function Chat({
  children,
  title = 'Optic MCP',
  caption,
}: {
  children: ReactNode;
  title?: string;
  caption?: string;
}) {
  return (
    <figure className="not-prose my-8">
      <div className="ot-chat">
        <div className="ot-chat-head">
          <span className="ot-chat-title">
            {title}
            <ChevronDown className="size-3.5" aria-hidden />
          </span>
          <Share className="size-4" aria-hidden />
        </div>
        <div className="ot-chat-body">{children}</div>
      </div>
      <figcaption className="ot-chat-caption">
        {caption ?? 'Sample conversation with illustrative data. Your numbers and wording will differ.'}
      </figcaption>
    </figure>
  );
}

export function Ask({ children }: { children: ReactNode }) {
  return (
    <div className="ot-ask">
      <div className="ot-ask-bubble">{children}</div>
    </div>
  );
}

export function Reply({ tools = [], children }: { tools?: string[]; children: ReactNode }) {
  for (const t of tools) {
    if (!toolByName.has(t)) throw new Error(`<Reply> unknown MCP tool "${t}"`);
  }
  return (
    <div className="ot-reply">
      {tools.map((t) => (
        <p key={t} className="ot-toolline" title={t}>
          {toolLabel(t)}
          <ChevronRight className="size-3.5" aria-hidden />
        </p>
      ))}
      <div className="ot-reply-body">{children}</div>
    </div>
  );
}
