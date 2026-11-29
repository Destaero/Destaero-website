/* =====================================================================
   Landfall (working name, a placeholder): header, menu sheet, account menu
   Round 4 (design/refine-r4.md, sections 4 and 5), round 5 (refine-r5.md
   section 5: 72px at 1025 and up, 64 below, read from --h-nav; the items
   sit on the 1248 content grid, 14/500 with 32px between texts; Sign in
   is plain text; Support opens the Help Center). The strip is
   transparent at the top of every page: light text while a hero photo
   sits under it ([data-hero-photo], or the 404's photo band), ink text
   elsewhere. Past 8px of scroll it turns solid white with --sh-header,
   and it goes back to transparent only at 2px or less, so a trackpad or
   iOS bounce never flickers it. It still hides on scroll down past 120
   and returns on any scroll up (400ms settle), always solid.
   The same scroll job runs the pinned compact search ([data-compact]):
   on home it appears once the hero card and photo have gone; it docks at
   74 under the header (with a white strip behind it, a sibling of the
   header, so the header can rise above the bar while a dropdown is open)
   or floats at 24 while the header is hidden. The hero caption fades
   before the header or the bar can cover it.
   Layout: the logo and "Shop travel" on the left; currency, Support,
   Trips and Sign in (or the account menu) on the right. No hover boxes:
   the landfall line grows under text items. Shop travel opens on hover
   (120ms intent, 300ms leave delay) and on click or keyboard; a click
   pins it. One dropdown open at a time; Escape, an outside click, a
   chosen link, a route change or tabbing out closes it.
   Booking flow (travelers, guests, checkout): a quiet header with the
   logo, "Secure booking", Support and the account only.
   Menu sheet below 1025 is rendered into <body>: the app goes inert,
   focus is trapped, Escape closes and focus returns to the opener. Its
   Settings group opens the currency picker (components/chrome/Currency.tsx).
   The signed-in state comes from the server session (lib/session.ts).
   Round 6: signed in, the trigger is the filled initial with the first
   name and "Account" under it; the menu greets, shows the next trip and
   lists Account, Trips, Saved, Travelers, Communications, Help Center and
   Sign out. The menu sheet's account group shows the same
   (components/chrome/AccountMenu.tsx). Arrow keys, Home and End move
   inside both dropdowns.
   Copy: landfall/content/copy.md, Header and Menu.
   ===================================================================== */
'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { addScrollJob, prefersReducedMotion, setAppInert, toast, trapTab } from '@/lib/client';
import { signOut as endSession, useSession } from '@/lib/session';
import { setSearch, useSearch } from '@/components/search/store';
import { CHOSEN_EVENT, CurrencyButton } from '@/components/chrome/Currency';
import { sheetNavigating, useSheetBack } from '@/lib/sheetBack';
import Icon from '@/components/ui/Icon';
import Logo from '@/components/chrome/Logo';
import { AccountPanel, AccountSheet, initialOf } from '@/components/chrome/AccountMenu';
import type { AccountUser } from '@/lib/session';

const COMPACT = 52;
/* the header's height in px, from --h-nav (7.2rem at 1025 and up, 6.4rem below; root 1rem = 10px) */
const readNav = () => (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--h-nav')) || 7.2) * 10;
/* solid past 8, transparent again at 2 or less (section 4.1) */
const SOLID_AT = 8, CLEAR_AT = 2;
/* Shop travel hover intent and leave delay: --d-hover-open and --d-hover-close in tokens.css */
const HOVER_OPEN = 120, HOVER_CLOSE = 300, DROP_OUT = 120;
/* what counts as a photo under the header: the home hero, and the 404's photo band */
const PHOTO = '[data-hero-photo], .x-lost__hero';

type Drop = 'shop' | 'acct';
/* what the arrow keys move between inside a dropdown (the account menu's trip card links carry data-drop-item) */
const DROP_ITEMS = '.m-drop__item, [data-drop-item]';
type IconName = Parameters<typeof Icon>[0]['name'];
type Tab = 'flights' | 'hotels';
/* Shop travel: the two products (two-tone spot icons, round 5), then the ways into them (also the menu sheet's first group) */
const PRODUCTS: { label: string; sub: string; href: string; icon: IconName; tab: Tab }[] = [
  { label: 'Flights', sub: 'Every fare priced up front', href: '/', icon: 'plane-duo', tab: 'flights' },
  { label: 'Stays', sub: 'The whole stay priced up front', href: '/?mode=hotels', icon: 'bed-duo', tab: 'hotels' }
];
const LINKS: { label: string; href: string; icon: IconName }[] = [
  { label: 'Trending destinations', href: '/#destinations', icon: 'pin' },
  { label: 'Browse by property type', href: '/?mode=hotels#property-types', icon: 'building' },
  { label: 'Deals', href: '/#deals', icon: 'deal' },
  { label: 'Popular searches', href: '/#popular', icon: 'search' }
];

/* the booking flow gets the quiet header (section 4.4) */
const isFlow = (p: string) => /^\/flights\/[^/]+\/passengers/.test(p) || /^\/hotels\/[^/]+\/guests/.test(p) || p === '/checkout' || p.startsWith('/checkout/');
/* hover opens only for a real mouse on a device that hovers */
const finePointer = (e: React.PointerEvent) => e.pointerType === 'mouse' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const session = useSession();
  const user = session.user;
  const search = useSearch();
  const ref = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const dropBtns = useRef<Partial<Record<Drop, HTMLButtonElement | null>>>({});
  const dropWraps = useRef<Partial<Record<Drop, HTMLDivElement | null>>>({});
  const shopPanel = useRef<HTMLDivElement>(null);
  const acctPanel = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  /* FIX1: choosing a currency from the menu closes the menu, so the new prices show */
  useEffect(() => {
    const shut = () => setMenu(false);
    window.addEventListener(CHOSEN_EVENT, shut);
    return () => window.removeEventListener(CHOSEN_EVENT, shut);
  }, []);
  const [drop, setDrop] = useState<Drop | null>(null);
  const [leaving, setLeaving] = useState<Drop | null>(null);
  const pinned = useRef(false);
  const openTimer = useRef(0);
  const closeTimer = useRef(0);
  const focusOnOpen = useRef<'first' | 'last' | null>(null);
  const prevDrop = useRef<Drop | null>(null);
  const home = pathname === '/';
  const flow = isFlow(pathname);

  /* ---- one scroll job for the header, the compact bar and the hero caption ---- */
  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    let lastY = window.scrollY;
    let hidden = false;
    let solid = window.scrollY > SOLID_AT;
    let NAV = readNav();
    const onResize = () => { NAV = readNav(); };
    window.addEventListener('resize', onResize);
    const desktopMq = window.matchMedia('(min-width: 1025px)');
    header.classList.remove('is-hidden');
    /* keyboard focus entering a hidden header brings it back */
    const onFocus = () => { hidden = false; header.classList.remove('is-hidden'); };
    header.addEventListener('focusin', onFocus);
    const stop = addScrollJob((y) => {
      const photo = document.querySelector<HTMLElement>(PHOTO);
      const card = document.querySelector<HTMLElement>('[data-hero-card] .m-search__card');
      const compact = document.querySelector<HTMLElement>('[data-compact]');
      const photoBox = photo ? photo.getBoundingClientRect() : null;
      const photoBottom = photoBox ? photoBox.bottom : -1;
      const locked = document.body.classList.contains('is-locked');
      if (Math.abs(y - lastY) > 4) { hidden = y > lastY && y > 120 && !locked; header.classList.toggle('is-hidden', hidden); }
      if (y < 60) { hidden = false; header.classList.remove('is-hidden'); }
      if (y > SOLID_AT) solid = true; else if (y <= CLEAR_AT) solid = false;
      let docked = false;
      if (compact) {
        const pageMode = compact.getAttribute('data-compact') === 'page';
        /* home: only once the photo's bottom has passed the bar's own bottom (floating 24 + 52, docked 74 + 52), so the bar never sits on the photo */
        const barBottom = hidden ? (desktopMq.matches ? 24 : 12) + COMPACT : NAV + 8 + COMPACT;
        const past = pageMode || (!!card && card.getBoundingClientRect().bottom < 0 && photoBottom < barBottom);
        docked = past && !hidden;
        compact.classList.toggle('is-shown', past);
        compact.classList.toggle('is-docked', docked);
        compact.inert = !past;
      }
      /* the caption fades well before the header or the bar (which comes in once the photo has gone) can reach it */
      const cover = (hidden ? 0 : NAV) + (photo ? 160 : 0);
      document.querySelectorAll<HTMLElement>('.o-hero__caption').forEach((el) => {
        el.classList.toggle('is-covered', el.getBoundingClientRect().top < cover + 8);
      });
      /* state A only while the header is transparent and the photo fills the strip behind it */
      const overPhoto = !solid && !!photoBox && photoBox.top <= 0 && photoBottom >= NAV + 4;
      header.classList.toggle('is-solid', solid);
      header.classList.toggle('-photo', overPhoto);
      header.classList.toggle('has-strip', docked);
      strip.current?.classList.toggle('is-shown', docked && solid);
      lastY = y;
    });
    return () => { stop(); header.removeEventListener('focusin', onFocus); window.removeEventListener('resize', onResize); };
  }, [pathname]);

  /* ---- dropdown helpers: pinned means opened by click or key, so leaving with the pointer keeps it open ---- */
  const clearTimers = () => { window.clearTimeout(openTimer.current); window.clearTimeout(closeTimer.current); };
  const close = () => { clearTimers(); pinned.current = false; setDrop(null); };
  const openPinned = (d: Drop) => { clearTimers(); pinned.current = true; setDrop(d); };

  /* ---- close the menus on navigation ---- */
  useEffect(() => { clearTimers(); pinned.current = false; setMenu(false); setDrop(null); }, [pathname]);
  useEffect(() => () => clearTimers(), []);

  /* ---- a closing panel fades out (120ms) before it unmounts; the header stays raised over the compact bar meanwhile ---- */
  useEffect(() => {
    const prev = prevDrop.current;
    prevDrop.current = drop;
    if (drop && focusOnOpen.current) {
      const items = (drop === 'shop' ? shopPanel : acctPanel).current?.querySelectorAll<HTMLElement>(DROP_ITEMS);
      if (items?.length) (focusOnOpen.current === 'first' ? items[0] : items[items.length - 1]).focus();
      focusOnOpen.current = null;
    }
    if (!prev || prev === drop) return;
    setLeaving(prev);
    const t = window.setTimeout(() => setLeaving(null), prefersReducedMotion() ? 1 : DROP_OUT);
    return () => window.clearTimeout(t);
  }, [drop]);
  useEffect(() => { ref.current?.classList.toggle('has-drop', !!drop || !!leaving); }, [drop, leaving]);

  /* ---- dropdowns: outside click and Escape ---- */
  useEffect(() => {
    if (!drop) return;
    const onDown = (e: MouseEvent) => { const t = e.target as Element; if (!t.closest?.('.o-header__drop')) close(); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (dropWraps.current[drop]?.contains(document.activeElement)) dropBtns.current[drop]?.focus();
      close();
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drop]);

  /* click: closed opens and pins; open by hover pins (so hover then click never flickers shut); pinned closes */
  const onDropClick = (d: Drop) => { if (drop === d && pinned.current) close(); else openPinned(d); };
  /* tabbing out of a dropdown closes it */
  const onWrapBlur = (d: Drop) => (e: React.FocusEvent<HTMLDivElement>) => {
    const to = e.relatedTarget as Node | null;
    if (to && !e.currentTarget.contains(to) && drop === d) close();
  };
  const wrapRef = (d: Drop) => (el: HTMLDivElement | null) => { dropWraps.current[d] = el; };
  const dropProps = (d: Drop) => ({ ref: (el: HTMLButtonElement | null) => { dropBtns.current[d] = el; }, type: 'button' as const, 'aria-expanded': drop === d, 'aria-controls': drop === d ? `drop-${d}` : undefined, onClick: () => onDropClick(d) });

  /* Shop travel hover: 120ms intent on the trigger, 300ms grace after leaving the trigger and the panel */
  const onShopEnter = (e: React.PointerEvent) => {
    if (!finePointer(e)) return;
    window.clearTimeout(closeTimer.current);
    if (drop === 'shop') return;
    window.clearTimeout(openTimer.current);
    openTimer.current = window.setTimeout(() => { pinned.current = false; setDrop('shop'); }, HOVER_OPEN);
  };
  const onShopWrapEnter = (e: React.PointerEvent) => { if (finePointer(e)) window.clearTimeout(closeTimer.current); };
  const onShopWrapLeave = (e: React.PointerEvent) => {
    if (!finePointer(e)) return;
    window.clearTimeout(openTimer.current);
    if (drop === 'shop' && !pinned.current) { window.clearTimeout(closeTimer.current); closeTimer.current = window.setTimeout(close, HOVER_CLOSE); }
  };
  /* keyboard: ArrowDown opens on the first link, ArrowUp on the last; inside, the arrows move (wrapping), Home and End jump */
  const onDropKey = (d: Drop) => (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const where = e.key === 'ArrowDown' ? 'first' : 'last';
    if (drop === d) {
      const items = (d === 'shop' ? shopPanel : acctPanel).current?.querySelectorAll<HTMLElement>(DROP_ITEMS);
      if (items?.length) (where === 'first' ? items[0] : items[items.length - 1]).focus();
      pinned.current = true;
      return;
    }
    focusOnOpen.current = where;
    openPinned(d);
  };
  const onShopKey = onDropKey('shop');
  const onPanelKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(DROP_ITEMS));
    if (!items.length) return;
    const i = items.indexOf(document.activeElement as HTMLElement);
    let next = -1;
    if (e.key === 'ArrowDown') next = (i + 1) % items.length;
    else if (e.key === 'ArrowUp') next = i <= 0 ? items.length - 1 : i - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    if (next < 0) return;
    e.preventDefault();
    items[next].focus();
  };

  async function signOut() {
    sheetNavigating(); close(); setMenu(false);
    await endSession();
    toast("You've signed out");
    router.push('/');
  }

  /* Flights and Stays go to / and /?mode=hotels; on home they switch the whole page in place (round 3, A0) */
  function onTab(e: React.MouseEvent, tab: Tab) {
    setSearch({ tab });
    if (!home) return;
    e.preventDefault();
  }
  const tabCurrent = (tab: Tab): 'page' | undefined => (pathname.startsWith(`/${tab}`) || (home && search.tab === tab) ? 'page' : undefined);
  const shopOpen = drop === 'shop', acctOpen = drop === 'acct';

  return (
    <>
      <header ref={ref} className={`o-header${home ? ' -photo' : ''}${flow ? ' -flow' : ''}`}>
        <div className="o-header__in">
          <Logo />
          {!flow && (
            <nav className="o-header__nav" aria-label="Main">
              <div ref={wrapRef('shop')} className={`o-header__drop${shopOpen ? ' is-open' : ''}`} onPointerEnter={onShopWrapEnter} onPointerLeave={onShopWrapLeave} onBlur={onWrapBlur('shop')}>
                <button className="o-header__link o-header__shop" {...dropProps('shop')} onPointerEnter={onShopEnter} onKeyDown={onShopKey}>Shop travel<Icon name="chev-d" size="sm" /></button>
                {(shopOpen || leaving === 'shop') && (
                  <div ref={shopPanel} className={`m-drop -left -shop${shopOpen ? '' : ' is-leaving'}`} id="drop-shop" inert={!shopOpen || undefined} onKeyDown={onPanelKey}>
                    <ul className="m-drop__list">
                      {PRODUCTS.map((i) => (
                        <li key={i.label}>
                          <Link prefetch={false} className="m-drop__item -product" href={i.href} onClick={(e) => { onTab(e, i.tab); close(); }} aria-current={tabCurrent(i.tab)}>
                            <span className="m-drop__icon" aria-hidden="true"><Icon name={i.icon} size="lg" /></span>
                            <span><span className="m-drop__label">{i.label}</span><span className="m-drop__sub">{i.sub}</span></span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="m-drop__rule" />
                    <ul className="m-drop__list">
                      {LINKS.map((i) => (
                        <li key={i.label}>
                          <Link prefetch={false} className="m-drop__item" href={i.href} onClick={() => close()}>
                            <span className="m-drop__icon" aria-hidden="true"><Icon name={i.icon} /></span>
                            <span className="m-drop__label">{i.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </nav>
          )}
          <div className="o-header__end">
            {flow ? (
              <>
                <span className="o-header__secure"><Icon name="lock" size="sm" />Secure booking</span>
                <Link prefetch={false} className="o-header__link o-header__wide" href="/help">Support</Link>
                <Link prefetch={false} className="o-header__icon o-header__help" href="/help" aria-label="Support"><Icon name="help" /></Link>
              </>
            ) : (
              <>
                <div className="o-header__wide"><CurrencyButton variant="header" className="o-header__link" /></div>
                <Link prefetch={false} className="o-header__link o-header__wide" href="/help" aria-current={pathname === '/help' || pathname.startsWith('/help/') ? 'page' : undefined}>Support</Link>
                <Link prefetch={false} className="o-header__link o-header__wide" href="/bookings" aria-current={pathname.startsWith('/bookings') ? 'page' : undefined}>Trips</Link>
              </>
            )}
            {user ? (
              <div ref={wrapRef('acct')} className="o-header__drop o-header__wide" onBlur={onWrapBlur('acct')}>
                {/* round 6: the initial, the first name and "Account" under it; the menu (AccountMenu.tsx) greets, shows the next trip and the account links */}
                <button className="o-header__link o-header__signin o-header__acct" {...dropProps('acct')} onKeyDown={onDropKey('acct')} aria-label={`Account menu, ${[user.firstName, user.lastName].filter(Boolean).join(' ') || user.email}`}>
                  <span className="o-header__avatar" aria-hidden="true">{initialOf(user)}</span>
                  <span className="o-header__accttext" aria-hidden="true"><span className="o-header__acctname">{user.firstName || 'Your account'}</span><span className="o-header__acctsub">Account</span></span>
                  <Icon name="chev-d" size="sm" />
                </button>
                {(acctOpen || leaving === 'acct') && (
                  <div ref={acctPanel} className={`m-drop -right m-acct${acctOpen ? '' : ' is-leaving'}`} id="drop-acct" inert={!acctOpen || undefined} onKeyDown={onPanelKey}>
                    <AccountPanel user={user} onGo={() => close()} onSignOut={signOut} />
                  </div>
                )}
              </div>
            ) : (
              /* final pass: until the session is read (loading on the server and in the first paint), the slot holds its place unseen, so a signed-in visitor never sees "Sign in" flash.
                 Round 5 (refine-r5.md 5.1): plain text like every other item, no pill */
              <Link prefetch={false} className={`o-header__link o-header__signin${session.status === 'ready' ? '' : ' is-pending'}`} href="/login" aria-current={pathname === '/login' ? 'page' : undefined}>Sign in</Link>
            )}
            <Link prefetch={false} className="o-header__icon o-header__account" href={user ? '/account' : '/login'} aria-label={user ? 'Your account' : 'Sign in or create an account'}>{/* FIX1: signed in shows a filled initial, so the two states differ */}{user && (user.firstName || user.email) ? <span className="o-header__avatar" aria-hidden="true">{initialOf(user)}</span> : <Icon name="user" />}</Link>
            {!flow && <button ref={menuBtn} type="button" className="o-header__icon o-header__menu" aria-expanded={menu} aria-controls={menu ? 'menu' : undefined} aria-label="Menu" onClick={() => setMenu(true)}><Icon name="menu" /></button>}
          </div>
        </div>
      </header>
      {/* the white strip behind the docked compact search (shown once the header is solid) */}
      <div ref={strip} className="o-header__strip" aria-hidden="true" />
      <MenuSheet open={menu} onClose={(focus) => { if (!focus) sheetNavigating(); setMenu(false); if (focus) window.setTimeout(() => menuBtn.current?.focus(), 40); }} user={user} onSignOut={signOut} onTab={(tab) => setSearch({ tab })} />
    </>
  );
}

function MenuSheet({ open, onClose, user, onSignOut, onTab }: { open: boolean; onClose: (focus: boolean) => void; user: AccountUser | null; onSignOut: () => void; onTab: (t: Tab) => void }) {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  /* FIX1: phone Back closes the menu instead of leaving the page */
  useSheetBack(open, () => onClose(true));
  useEffect(() => {
    if (open) {
      setMounted(true);
      setAppInert(true);
      document.body.classList.add('is-locked');
      return;
    }
    if (!mounted) return;
    setShown(false);
    setAppInert(false);
    document.body.classList.remove('is-locked');
    const t = window.setTimeout(() => setMounted(false), prefersReducedMotion() ? 0 : 220);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  /* once the sheet is in the page: fade it in and focus the close button (the ref exists only after this commit) */
  useEffect(() => {
    if (!mounted || !open) return;
    const raf = requestAnimationFrame(() => { setShown(true); closeRef.current?.focus(); });
    return () => cancelAnimationFrame(raf);
  }, [mounted, open]);
  if (!mounted) return null;
  const row = (href: string, label: string, extra?: () => void) => (
    <Link prefetch={false} className="o-menu__link" href={href} onClick={() => { extra?.(); onClose(false); }}>{label}<Icon name="chev-r" /></Link>
  );
  /* the currency picker opens over the sheet and, on closing, unlocks the page; focus coming back into the sheet locks it again */
  const relock = () => { if (open) { setAppInert(true); document.body.classList.add('is-locked'); } };
  return createPortal(
    <div className={`o-menu${shown ? ' is-open' : ''}`} id="menu" role="dialog" aria-modal="true" aria-label="Menu"
      onFocus={relock} onKeyDown={(e) => { if (e.key === 'Escape') onClose(true); else trapTab(e); }}>
      <div className="o-menu__top">
        <Logo onClick={() => onClose(false)} />
        <button ref={closeRef} type="button" className="a-roundx" aria-label="Close menu" onClick={() => onClose(true)}><Icon name="close" /></button>
      </div>
      <div className="o-menu__groups">
        <div className="o-menu__group">
          <p className="o-menu__head">Shop travel</p>
          {PRODUCTS.map((i) => (
            <Link key={i.label} prefetch={false} className="o-menu__prod" href={i.href} onClick={() => { onTab(i.tab); onClose(false); }}>
              <Icon name={i.icon} size="lg" />
              <span><span className="o-menu__label">{i.label}</span><span className="o-menu__sub">{i.sub}</span></span>
            </Link>
          ))}
          {LINKS.map((i) => (
            <Link key={i.label} prefetch={false} className="o-menu__shop" href={i.href} onClick={() => onClose(false)}>
              <Icon name={i.icon} />
              <span className="o-menu__label">{i.label}</span>
            </Link>
          ))}
        </div>
        <div className="o-menu__group">
          <p className="o-menu__head">Your account</p>
          {user ? (
            <AccountSheet user={user} onGo={() => onClose(false)} onSignOut={onSignOut} />
          ) : (
            <>
              {row('/bookings', 'Your trips')}
              <div className="o-menu__cta">
                <Link prefetch={false} className="a-button -still" href="/login" onClick={() => onClose(false)}>Sign in<Icon name="arrow" /></Link>
                <Link prefetch={false} className="a-button -outline -still" href="/register" onClick={() => onClose(false)}>Create an account</Link>
              </div>
            </>
          )}
        </div>
        <div className="o-menu__group">
          <p className="o-menu__head">Support</p>
          {row('/help', 'Help Center')}
          {row('/contact', 'Contact us')}
          {row('/about', 'About Destaero')}
          {row('/terms', 'Terms and conditions')}
          {row('/privacy', 'Privacy policy')}
        </div>
        <div className="o-menu__group">
          <p className="o-menu__head">Settings</p>
          <CurrencyButton variant="row" className="o-menu__cur" />
        </div>
      </div>
    </div>,
    document.body
  );
}
