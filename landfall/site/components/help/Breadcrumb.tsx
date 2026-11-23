/* =====================================================================
   Landfall (working name, a placeholder): Help Center breadcrumb
   Round 5 (refine-r5.md 10.4, 10.5). Only on help topic and article
   pages (deep inner pages; the anti-slop rule's own exception). A
   labelled nav holding an <ol>; links in --c-link 13/500, the current
   page muted with aria-current; a 12px caret between, decorative.
   ===================================================================== */
import Link from 'next/link';
import Icon from '@/components/ui/Icon';

export type Crumb = { label: string; href?: string };

export default function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="hc-crumbs">
      <ol>
        {items.map((c, i) => (
          <li key={c.label}>
            {i > 0 && <Icon name="chev-r" className="hc-crumbs__sep" />}
            {c.href ? <Link prefetch={false} href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
