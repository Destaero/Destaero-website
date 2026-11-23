/* =====================================================================
   travel-booking, Landfall (working name, a placeholder): Help article
   Round 5 (design/refine-r5.md 10.5). Breadcrumb (Help Center, topic),
   the title as the H1 and its summary, the body, "Was this article
   helpful?", related articles; at 1025 and up a sticky aside with the
   topic's other articles and the contact options. An unknown article is
   a 404; an article under the wrong topic redirects to its own. The
   stays article shows the body that matches staysOpen().
   ===================================================================== */
import type { Metadata } from 'next';
import '@/app/styles/help.css';
import { notFound, redirect } from 'next/navigation';
import Breadcrumb from '@/components/help/Breadcrumb';
import ArticleBody, { typo } from '@/components/help/ArticleBody';
import ArticleList, { InTopic } from '@/components/help/ArticleList';
import ContactOptions from '@/components/help/ContactOptions';
import Helpful from '@/components/help/Helpful';
import { articleBySlug, articleHref, articlesIn, fill, topicBySlug, type HelpArticle } from '@/lib/help/content';
import { staysOpen } from '@/server/env';

type Props = { params: Promise<{ topic: string; article: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = articleBySlug((await params).article, staysOpen());
  if (!a) return { title: 'Help Center' };
  return { title: `${typo(a.title)} | Help Center`, description: fill(a.summary) };
}

export default async function HelpArticlePage({ params }: Props) {
  const p = await params;
  const open = staysOpen();
  const a = articleBySlug(p.article, open);
  if (!a) notFound();
  if (a.topic !== p.topic) redirect(articleHref(a));
  const t = topicBySlug(a.topic)!;
  const related = a.related.map((s) => articleBySlug(s, open)).filter((x): x is HelpArticle => !!x).slice(0, 5);
  return (
    <div className="hc-page">
      <div className="l-container">
        <Breadcrumb items={[{ label: 'Help Center', href: '/help' }, { label: t.title, href: `/help/${t.slug}` }]} />
        <div className="hc-split">
          <article className="hc-split__main hc-article">
            <h1 className="t-page">{typo(a.title)}</h1>
            <p className="t-lead hc-article__sum">{typo(a.summary)}</p>
            <ArticleBody body={a.body} />
            <Helpful slug={a.slug} />
            {related.length > 0 && (
              <section className="hc-related" aria-labelledby="hc-rel-h">
                <h2 id="hc-rel-h" className="t-section">Related articles</h2>
                <ArticleList articles={related} />
              </section>
            )}
          </article>
          <aside className="hc-aside" aria-label="More help">
            <InTopic articles={articlesIn(t.slug, open)} current={a.slug} />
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
