/* =====================================================================
   Landfall (working name, a placeholder): Help Center article lists
   Round 5 (refine-r5.md 10.3 to 10.5). One bordered panel of link rows
   with hairlines between, used four ways:
   - summary: title 16/600 over a one-line summary (topic page, results)
   - topicName: the topic at the right from 1025 (search results)
   - columns: two columns from 1025 (the hub's Popular articles, 16/500)
   - plain: titles only (Related articles)
   InTopic is the article page aside: the topic's articles as text rows,
   the current one marked aria-current with the land dot.
   ===================================================================== */
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { articleHref, topicBySlug, type HelpArticle } from '@/lib/help/content';
import { typo } from './ArticleBody';

type Props = { articles: HelpArticle[]; summary?: boolean; topicName?: boolean; columns?: boolean; className?: string };

export default function ArticleList({ articles, summary, topicName, columns, className }: Props) {
  const cls = ['hc-list', summary ? '-summary' : '', columns ? '-cols' : '', className || ''].filter(Boolean).join(' ');
  return (
    <ul className={cls}>
      {articles.map((a) => (
        <li key={a.slug}>
          <Link prefetch={false} className="hc-row" href={articleHref(a)}>
            <span className="hc-row__text">
              <span className="hc-row__title">{typo(a.title)}</span>
              {summary && <span className="hc-row__sum">{typo(a.summary)}</span>}
            </span>
            {topicName && <span className="hc-row__topic">{topicBySlug(a.topic)?.title}</span>}
            <Icon name="chev-r" className="hc-row__caret" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function InTopic({ articles, current }: { articles: HelpArticle[]; current: string }) {
  return (
    <section className="hc-aside__sec" aria-labelledby="hc-in-h">
      <h2 id="hc-in-h" className="hc-aside__title">In this topic</h2>
      <ul className="hc-intopic">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link prefetch={false} href={articleHref(a)} aria-current={a.slug === current ? 'page' : undefined}>{typo(a.title)}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
