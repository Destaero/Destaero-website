/* =====================================================================
   Landfall (working name, a placeholder): a help article's body
   Round 5 (refine-r5.md 10.5). Renders HelpBlock[] from lib/help/content.ts:
   paragraphs, bullet lists, numbered steps (a real <ol>), H2s and notices.
   Only [label](/path) and [label](/path#hash) become links (next/link);
   anything else prints as text. No HTML in content. typo() sets plain
   quotes and apostrophes as typographic ones for the screen.
   ===================================================================== */
import { Fragment, type ReactNode } from 'react';
import Link from 'next/link';
import Notice from '@/components/ui/Notice';
import { fill, type HelpBlock } from '@/lib/help/content';

/* "x" to “x”, ' to ’ (the content keeps plain marks so search matches what people type) */
export function typo(text: string): string {
  return fill(text).replace(/(^|[\s([])"/g, '$1“').replace(/"/g, '”').replace(/'/g, '’');
}

const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/* text with its internal links */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const at = m.index ?? 0;
    if (at > last) out.push(typo(text.slice(last, at)));
    out.push(<Link key={at} prefetch={false} className="a-link" href={m[2]}>{typo(m[1])}</Link>);
    last = at + m[0].length;
  }
  if (last < text.length) out.push(typo(text.slice(last)));
  return <>{out.map((x, i) => <Fragment key={i}>{x}</Fragment>)}</>;
}

export default function ArticleBody({ body }: { body: HelpBlock[] }) {
  return (
    <div className="hc-body t-read">
      {body.map((b, i) => {
        if ('p' in b) return <p key={i}><Rich text={b.p} /></p>;
        if ('list' in b) return <ul key={i} className="hc-body__list">{b.list.map((x) => <li key={x}><Rich text={x} /></li>)}</ul>;
        if ('steps' in b) return <ol key={i} className="hc-body__steps">{b.steps.map((x) => <li key={x}><Rich text={x} /></li>)}</ol>;
        if ('h' in b) return <h2 key={i} className="t-section hc-body__h">{typo(b.h)}</h2>;
        return <Notice key={i} tone={b.tone ?? 'info'} className="hc-body__note"><p><Rich text={b.note} /></p></Notice>;
      })}
    </div>
  );
}
