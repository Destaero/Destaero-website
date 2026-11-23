/* =====================================================================
   travel-booking, Landfall (working name, a placeholder): Help Center hub
   Round 5 (design/refine-r5.md 10.3). Top (title, lead, search, photo),
   the two quick cards, then either the search results (?q=, rendered
   here so a search is shareable) or the topics and popular articles;
   "How booking works" (moved from home), the safety notice and the
   contact options (#contact). 5.6rem between blocks.
   Copy: refine-r5.md 10.3, word for word.
   ===================================================================== */
import type { Metadata } from 'next';
import '@/app/styles/help.css';
import Link from 'next/link';
import Photo from '@/components/ui/Photo';
import Notice from '@/components/ui/Notice';
import HelpSearch from '@/components/help/HelpSearch';
import TopicTiles from '@/components/help/TopicTiles';
import ArticleList from '@/components/help/ArticleList';
import ContactOptions, { QuickCards } from '@/components/help/ContactOptions';
import HowSteps from '@/components/help/HowSteps';
import SectionHead from '@/components/ui/SectionHead';
import { HUB_PHOTO, TOPICS, articlesIn, popularArticles, searchHelp } from '@/lib/help/content';
import { staysOpen } from '@/server/env';

export const metadata: Metadata = {
  title: 'Help Center',
  description: 'Answers about booking flights and stays, payments, changes, refunds and your trips on Landfall.'
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function HelpHub({ searchParams }: Props) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw)?.trim().slice(0, 80) ?? '';
  const open = staysOpen();
  const results = q ? searchHelp(q, open) : [];
  const popular = popularArticles(open);
  const topics = TOPICS.map((t) => ({ ...t, count: articlesIn(t.slug, open).length }));
  const count = `${results.length} ${results.length === 1 ? 'article' : 'articles'} for “${q}”`;

  return (
    <div className="hc-page -hub">
      <div className="l-container">
        <div className="hc-top">
          <div className="hc-top__text">
            <h1 className="t-display t-h1">Help Center</h1>
            <p className="hc-lead">Answers about booking, payments, changes and your trips. Search, or pick a topic.</p>
            <HelpSearch q={q} />
          </div>
          <Photo name={HUB_PHOTO.name} fx={HUB_PHOTO.fx} fy={HUB_PHOTO.fy} alt="" priority className="hc-top__photo" sizes="(min-width: 1025px) 440px, (min-width: 641px) calc(100vw - 6.4rem), calc(100vw - 3.2rem)" />
        </div>

        <QuickCards />

        {q ? (
          <section className="hc-block hc-results" aria-labelledby="hc-res-h">
            {results.length ? (
              <>
                <h2 id="hc-res-h" className="t-section">{count}</h2>
                <p className="sr-only" role="status" aria-live="polite">{count}</p>
                <ArticleList articles={results} summary topicName />
                <p className="hc-results__clear"><Link prefetch={false} className="a-link" href="/help">Clear search</Link></p>
              </>
            ) : (
              <>
                <h2 id="hc-res-h" className="t-section">No articles match &ldquo;{q}&rdquo;</h2>
                <p className="sr-only" role="status" aria-live="polite">No articles match &ldquo;{q}&rdquo;</p>
                <p className="hc-sub">Try another word, or <a className="a-link" href="#contact">contact us</a>.</p>
                <h3 className="hc-results__pop">Popular articles</h3>
                <ArticleList articles={popular} columns />
                <p className="hc-results__clear"><Link prefetch={false} className="a-link" href="/help">Clear search</Link></p>
              </>
            )}
          </section>
        ) : (
          <>
            <section className="hc-block" aria-labelledby="hc-topics-h">
              <SectionHead id="hc-topics-h" title="Browse by topic" />
              <TopicTiles topics={topics} />
            </section>
            <section className="hc-block" aria-labelledby="hc-pop-h">
              <SectionHead id="hc-pop-h" title="Popular articles" />
              <ArticleList articles={popular} columns />
            </section>
          </>
        )}

        <div className="hc-block"><HowSteps /></div>

        <div className="hc-block">
          {/* CLIENT TO CONFIRM (refine-r5.md 20, item 3): "We never ask for card details by phone, email or chat". Written as the build behaves today. */}
          <Notice tone="info" title="We never ask for card details by phone, email or chat" className="hc-safety">
            <p>You pay on the site, through Stripe, and nowhere else. If someone asks for your card details in a call or a message, don&rsquo;t share them and contact us.</p>
          </Notice>
        </div>

        <section className="hc-block" id="contact" aria-labelledby="hc-contact-h">
          <SectionHead id="hc-contact-h" title="Still need help?" sub="Have your booking reference ready. It’s in your confirmation email." />
          {/* CLIENT COPY REQUIRED: support hours, once the client gives them (none shown until then). */}
          <ContactOptions />
        </section>
      </div>
    </div>
  );
}
