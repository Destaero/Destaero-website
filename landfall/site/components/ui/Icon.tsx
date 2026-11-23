/* Landfall (working name, a placeholder): one icon from the sprite in
   components/chrome/Sprite.tsx. Always decorative: give the control its
   own accessible name.
   - UI glyphs (Phosphor 2.1.1, MIT, fill or bold by role): size 'sm' 16px,
     default 20px, 'lg' 24px.
   - Spot art (ids ending -duo, Landfall's own flat drawings on a 48 grid):
     'spot' 32px, 'spot-lg' 40px, 'spot-xl' 48px. The -duo class is added
     here; its tones come from the --spot-* properties in global.css (Icons
     block), and -on-dark on the icon or a container recolours it for navy. */
import type { IconName } from '@/components/chrome/Sprite';

type IconSize = 'sm' | 'lg' | 'spot' | 'spot-lg' | 'spot-xl';

export default function Icon({ name, size, className }: { name: IconName; size?: IconSize; className?: string }) {
  const cls = ['a-svg', size ? `-${size}` : '', name.endsWith('-duo') ? '-duo' : '', className || ''].filter(Boolean).join(' ');
  return <svg className={cls} aria-hidden="true" focusable="false"><use href={`#i-${name}`} /></svg>;
}
