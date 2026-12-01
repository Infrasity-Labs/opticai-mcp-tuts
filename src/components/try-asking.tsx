'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

/** Copyable prompts the reader can paste into Claude. */
export function TryAsking({ items }: { items: string[] }) {
  const [copied, setCopied] = useState<number | null>(null);
  return (
    <ul className="ot-try not-prose">
      {items.map((text, i) => (
        <li key={text}>
          <span>{text}</span>
          <button
            type="button"
            aria-label={`Copy prompt: ${text}`}
            onClick={async () => {
              await navigator.clipboard.writeText(text);
              setCopied(i);
              setTimeout(() => setCopied((c) => (c === i ? null : c)), 1500);
            }}
          >
            {copied === i ? <Check className="size-4" /> : <Copy className="size-4" />}
          </button>
        </li>
      ))}
    </ul>
  );
}
