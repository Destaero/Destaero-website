/* =====================================================================
   Landfall (working name, a placeholder): the section head
   One pattern for every section on the site (round 5 copy pass): an H2,
   an optional one-line sub-line, and an optional right-aligned link
   ("See all" style) or action where the section has more. The styles are
   .a-head in the Type block of global.css; spacing comes from tokens
   (--s-head-sub between the H2 and its sub-line, --s-head to the content).
   size: 'display' (home, Help Center and band sections, .t-display.t-h2)
   or 'section' (inside product and account pages, .t-section).
   split: Kasa's word reveal on the H2 (home's first section only).
   ===================================================================== */
import Link from 'next/link';
import type { ReactNode } from 'react';
import Icon from './Icon';
import SplitText from './SplitText';

type Props = {
  id: string;
  title: string;
  sub?: ReactNode;
  more?: { href: string; label: string; aria?: string };
  action?: ReactNode;
  size?: 'display' | 'section';
  as?: 'h2' | 'h3';
  split?: boolean;
  className?: string;
  titleClass?: string;
};

export default function SectionHead({ id, title, sub, more, action, size = 'display', as = 'h2', split, className, titleClass }: Props) {
  const cls = [size === 'display' ? 't-display t-h2' : 't-section', 'a-head__title', titleClass || ''].filter(Boolean).join(' ');
  const H = as;
  return (
    <div className={['a-head', className || ''].filter(Boolean).join(' ')}>
      <div className="a-head__text">
        {split ? <SplitText as={as} className={cls} id={id}>{title}</SplitText> : <H className={cls} id={id}>{title}</H>}
        {sub && <p className="a-head__sub">{sub}</p>}
      </div>
      {more && (
        <Link prefetch={false} className="a-head__more" href={more.href} aria-label={more.aria}>
          {more.label}<Icon name="arrow" size="sm" />
        </Link>
      )}
      {action}
    </div>
  );
}
