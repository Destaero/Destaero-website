/* =====================================================================
   travel-booking, Landfall (working name, a placeholder): Help topic
   Round 5 (design/refine-r5.md 10.4). Breadcrumb, the topic title and
   blurb, every article in the topic as a bordered list; at 1025 and up
   a sticky aside with the other topics and the contact options (after
   the list below 1025). An unknown topic is a 404.
   ===================================================================== */
import type { Metadata } from 'next';
import '@/app/styles/help.css';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/help/Breadcrumb';
import ArticleList from '@/components/help/ArticleList';
import { typo } from '@/components/help/ArticleBody';
import { OtherTopics } from '@/components/help/TopicTiles';
import ContactOptions from '@/components/help/ContactOptions';
import { TOPICS, articlesIn, topicBySlug } from '@/lib/help/content';
import { staysOpen } from '@/server/env';

type Props = { params: Promise<{ topic: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = topicBySlug((await params).topic);
  if (!t) return { title: 'Help Center' };
  return { title: `${t.title} | Help Center`, description: `${t.blurb}. Answers from the Landfall Help Center.` };
}

export default async function HelpTopicPage({ params }: Props) {
  const t = topicBySlug((await params).topic);
  if (!t) notFound();
  const list = articlesIn(t.slug, staysOpen());
  return (
    <div className="hc-page">
      <div className="l-container">
        <Breadcrumb items={[{ label: 'Help Center', href: '/help' }, { label: t.title }]} />
        <h1 className="t-display t-h1">{t.title}</h1>
        <p className="hc-lead">{typo(t.blurb)}</p>
        <div className="hc-split">
          <div className="hc-split__main">
            <h2 className="sr-only">Articles</h2>
            <ArticleList articles={list} summary />
          </div>
          <aside className="hc-aside" aria-label="More help">
            <OtherTopics topics={TOPICS.filter((x) => x.slug !== t.slug)} />
            <section className="hc-aside__sec" aria-labelledby="hc-aside-contact-h">
              <h2 id="hc-aside-contact-h" className="hc-aside__title">Contact us</h2>
              <ContactOptions rows />
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
