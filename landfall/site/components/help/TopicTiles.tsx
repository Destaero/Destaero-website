/* =====================================================================
   Landfall (working name, a placeholder): Help Center topics
   Round 5 (refine-r5.md 10.3, 10.4).
   - TopicTiles: "Browse by topic" on the hub, a navigation grid of six
     link tiles (3 columns at 1025 and up, 2 at 641, 1 at 390): a 28px
     two-tone icon, the title over its article count, a caret. Hover is
     border and shadow only, never a lift (Booking's calm).
   - OtherTopics: the five other topics as rows in a topic page's aside.
   ===================================================================== */
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import type { HelpTopic } from '@/lib/help/content';

export type TopicWithCount = HelpTopic & { count: number };

export default function TopicTiles({ topics }: { topics: TopicWithCount[] }) {
  return (
    <ul className="hc-tiles">
      {topics.map((t) => (
        <li key={t.slug}>
          <Link prefetch={false} className="hc-tile" href={`/help/${t.slug}`}>
            <Icon name={t.icon} className="hc-tile__icon" />
            <span className="hc-tile__text">
              <span className="hc-tile__title">{t.title}</span>
              <span className="hc-tile__count">{t.count === 1 ? '1 article' : `${t.count} articles`}</span>
            </span>
            <Icon name="chev-r" className="hc-tile__caret" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function OtherTopics({ topics }: { topics: HelpTopic[] }) {
  return (
    <section className="hc-aside__sec" aria-labelledby="hc-other-h">
      <h2 id="hc-other-h" className="hc-aside__title">Other topics</h2>
      <ul className="hc-others">
        {topics.map((t) => (
          <li key={t.slug}>
            <Link prefetch={false} className="hc-other" href={`/help/${t.slug}`}>
              <Icon name={t.icon} size="lg" />
              <span>{t.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
