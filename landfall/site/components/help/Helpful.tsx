/* =====================================================================
   Landfall (working name, a placeholder): "Was this article helpful?"
   Round 5 (refine-r5.md 10.5, 10.6). Two outline buttons, Yes and No,
   each aria-pressed once chosen, then both disabled. The answer posts to
   /api/help/feedback (fire and forget: the reply shows whatever the
   server says) and is remembered for this article in sessionStorage, so
   a reload shows the reply line again. The reply is a role="status" line
   that appears without animation.
   ===================================================================== */
'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { api } from '@/lib/api';

type Vote = 'yes' | 'no' | null;
const key = (slug: string) => `landfall:help:${slug}`;

export default function Helpful({ slug }: { slug: string }) {
  const [vote, setVote] = useState<Vote>(null);

  useEffect(() => {
    try {
      const v = window.sessionStorage.getItem(key(slug));
      if (v === 'yes' || v === 'no') setVote(v);
    } catch { /* storage blocked: the buttons stay open */ }
  }, [slug]);

  function choose(v: 'yes' | 'no') {
    if (vote) return;
    setVote(v);
    try { window.sessionStorage.setItem(key(slug), v); } catch { /* storage blocked: this visit only */ }
    void api('/api/help/feedback', { method: 'POST', body: { article: slug, helpful: v === 'yes' } });
  }

  return (
    <section className="hc-helpful" aria-labelledby="hc-helpful-h">
      <h2 id="hc-helpful-h" className="hc-helpful__title">Was this article helpful?</h2>
      <div className="hc-helpful__btns">
        <button type="button" className="a-button -outline -still hc-helpful__btn" aria-pressed={vote === 'yes'} aria-disabled={vote ? true : undefined} onClick={() => choose('yes')}>
          <Icon name="thumbs-up" size="sm" />Yes
        </button>
        <button type="button" className="a-button -outline -still hc-helpful__btn" aria-pressed={vote === 'no'} aria-disabled={vote ? true : undefined} onClick={() => choose('no')}>
          <Icon name="thumbs-down" size="sm" />No
        </button>
      </div>
      <div role="status" className="hc-helpful__reply">
        {vote === 'yes' && <p>Thanks for telling us.</p>}
        {vote === 'no' && (
          <>
            <p>Sorry this didn&rsquo;t help. Tell us what you were looking for:</p>
            <p className="hc-helpful__links">
              <Link prefetch={false} className="a-link" href={`/contact?topic=help&article=${encodeURIComponent(slug)}`}>Send us a message</Link>
              <Link prefetch={false} className="a-link" href="/help#contact">See all contact options</Link>
            </p>
          </>
        )}
      </div>
    </section>
  );
}
