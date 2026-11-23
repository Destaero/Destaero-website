/* =====================================================================
   Landfall (working name, a placeholder): "Before and after you book"
   Round 5 (design/refine-r5.md 9.5). Three photo cards, each with its own
   action: Trips, prices in your currency, the Help Center. No border and
   no fill (only the button links, so the card carries no chrome).
   1025 and up: three columns. Below: a rail with scroll snap (the shared
   Rail), 30rem cards at 641 to 1024 and 82vw at 390, the next one peeking.
   ===================================================================== */
'use client';
import Icon from '@/components/ui/Icon';
import Photo, { hasPhoto } from '@/components/ui/Photo';
import { ButtonLink } from '@/components/ui/Button';
import { Rail } from '@/components/ui/Rail';
import SectionHead from '@/components/ui/SectionHead';
import { openCurrencyPicker } from '@/components/chrome/Currency';
import { useSession } from '@/lib/session';
import { CURRENCIES } from '@/lib/currency';

/* the round-5 photos (refine-r5.md 11.4), 16:9 */
const PHOTO = {
  trips: ['benefits/packing-suitcase'],
  currency: ['benefits/airport-window'],
  help: ['benefits/terminal-bright']
};
const SIZES = '(min-width: 1312px) 400px, (min-width: 1025px) 31vw, (min-width: 641px) 300px, 82vw';

function Card({ photo, title, line, action }: { photo: string[]; title: string; line: string; action: React.ReactNode }) {
  const name = photo.find(hasPhoto);
  return (
    <article className="m-benefit">
      {name && <Photo name={name} alt="" sizes={SIZES} className="m-benefit__photo" />}
      <h3 className="m-benefit__title">{title}</h3>
      <p className="m-benefit__line">{line}</p>
      <div className="m-benefit__action">{action}</div>
    </article>
  );
}

export default function Benefits() {
  const { user } = useSession();
  const head = <SectionHead id="more-title" title="Before and after you book" />;
  return (
    <section className="o-sec o-more" id="more" aria-labelledby="more-title">
      <div className="l-container">
        <Rail head={head} label="Before and after you book" className="-benefits">
          <Card photo={PHOTO.trips} title="Every trip in one place" line="Bookings, references and e-tickets together, on your phone or computer."
            action={user
              ? <ButtonLink href="/bookings" className="-outline" arrow>View your trips</ButtonLink>
              : <ButtonLink href="/register" className="-outline" arrow>Create an account</ButtonLink>} />
          <Card photo={PHOTO.currency} title="Prices in your currency" line={`Show amounts in ${CURRENCIES.length} currencies at today’s rate. You always pay in US dollars.`}
            action={<button type="button" className="a-button -outline" onClick={openCurrencyPicker} aria-haspopup="dialog">Change currency<Icon name="arrow" /></button>} />
          <Card photo={PHOTO.help} title="Answers in plain words" line="Changes, refunds, payments and bags, explained in the Help Center."
            action={<ButtonLink href="/help" className="-outline" arrow>Get help</ButtonLink>} />
        </Rail>
      </div>
    </section>
  );
}
