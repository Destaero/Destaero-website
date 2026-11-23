/* =====================================================================
   Landfall (working name, a placeholder): Help Center search
   Round 5 (refine-r5.md 10.3). A plain GET form to /help?q=, so results
   are server-rendered and shareable and it works without JavaScript.
   role="search" with a visually hidden label; a 5.2rem field with the
   magnifying glass inside and an inner Search button beside it.
   ===================================================================== */
import Icon from '@/components/ui/Icon';

export default function HelpSearch({ q = '' }: { q?: string }) {
  return (
    <form role="search" action="/help" method="get" className="hc-search" aria-label="Help Center">
      <label htmlFor="hc-q" className="sr-only">Search help</label>
      <span className="hc-search__field">
        <Icon name="search" className="hc-search__icon" />
        <input id="hc-q" name="q" type="search" defaultValue={q} placeholder="Try refund or e-ticket" autoComplete="off" enterKeyHint="search" maxLength={80} />
      </span>
      <button type="submit" className="a-button -inner hc-search__go">Search</button>
    </form>
  );
}
