/* =====================================================================
   travel-booking, Landfall (working name, a placeholder): Contact
   Group H. Phone and email large (V10 sizes), then the form with a real
   status. No support hours (copy.md: none given). A decorative water
   photo beside the details (the image rule; alt="").
   Copy: landfall/content/copy.md, Contact (as content/copy.md).
   ===================================================================== */
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SITE } from '@/lib/site';
import Link from 'next/link';
import { ContactForm } from '@/components/account/Pages';
import Photo from '@/components/ui/Photo';
import Icon from '@/components/ui/Icon';
import { articleBySlug } from '@/lib/help/content';

export const metadata: Metadata = {
  title: 'Contact us',
  description: 'Call or email Landfall about a booking, a payment or anything else on the site. Have your booking reference ready.'
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ContactPage({ searchParams }: Props) {
  /* ?topic=help&article=<slug> (refine-r5.md 10.1): the form names the article the message is about */
  const sp = await searchParams;
  const slug = typeof sp.article === 'string' ? sp.article : '';
  const article = sp.topic === 'help' && slug ? articleBySlug(slug, true)?.title : undefined;
  return (
    <div className="t-page t-contact">
      <div className="l-container x-contact">
        <div className="x-contact__intro">
          <h1 className="t-display t-h1">Contact us</h1>
          <p className="t-lead">Call or email us about a booking, a payment or anything else. For a trip, have your booking reference ready: it’s in your confirmation email.</p>
          {/* CLIENT COPY REQUIRED: the hours and reply time are placeholders in lib/site.ts */}
          <dl className="x-contact__details">
            <div><dt>Phone</dt><dd><a className="x-contact__phone t-num" href={SITE.phoneHref} aria-label={`Call ${SITE.phone}`}>{SITE.phone}</a><span className="x-contact__hours">{SITE.phoneHours}</span></dd></div>
            <div><dt>Email</dt><dd><a className="x-contact__email" href={`mailto:${SITE.email}`}>{SITE.email}</a><span className="x-contact__hours">{SITE.emailReply}</span></dd></div>
          </dl>
        </div>
        <Photo name="pages/airport-window" alt="" sizes="(min-width: 1025px) 520px, 100vw" className="x-contact__photo" fx={58} fy={50} />
      </div>
      <section className="l-narrow x-contact__form" aria-labelledby="ct-h">
        {/* round 5 (refine-r5.md 12, item 17): the Help Center first, then the form */}
        <Link prefetch={false} className="m-card x-contact__help" href="/help">
          <Icon name="headset-duo" size="spot" />
          <span className="x-contact__helptext"><span className="x-contact__helptitle">Find answers in the Help Center</span><span className="t-small t-muted">Bookings, payments, changes and refunds, in short articles</span></span>
          <Icon name="chev-r" className="x-contact__helpgo" />
        </Link>
        <h2 id="ct-h" className="t-section">Send us a message</h2>
        {/* the form reads ?ref= and ?topic= ("Contact us to cancel" on a booking, a help article) */}
        <Suspense><ContactForm article={article} /></Suspense>
      </section>
    </div>
  );
}
