/* =====================================================================
   Landfall: "You won't be charged yet" (refine-r4.md 12, item 2)
   Under every button before payment: Continue on flight details and on
   travelers, Reserve on stay rooms, Continue on guests. 13/500 muted
   with a 14px lock, 8px under the button; centred under a full-width
   button (center), left-aligned under an inline one (the default).
   Styles: booking.css, .bk-notcharged.
   ===================================================================== */
import Icon from '@/components/ui/Icon';

export default function NotCharged({ center, className }: { center?: boolean; className?: string }) {
  return (
    <p className={['bk-notcharged', center ? '-center' : '', className || ''].filter(Boolean).join(' ')}>
      <Icon name="lock" size="sm" />You won’t be charged yet
    </p>
  );
}
