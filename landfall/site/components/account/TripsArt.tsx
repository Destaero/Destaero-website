/* =====================================================================
   Landfall: the Trips empty-state drawing (round 6)
   An original flat drawing for "No trips yet" and "No saves yet": a
   suitcase with its luggage tag at the water's edge, the landfall line
   flying out to a lighthouse on a cyan headland. 'trips' adds a boarding
   pass; 'saved' a postcard with a heart, and a heart on the tag.
   Same rules as the sprite's spot art: flat tones, no gradients, no
   hairlines, light from the top left; blue and cyan only, the land cyan
   marking where you arrive. Decorative (aria-hidden): the heading next to
   it says what the state is.
   ===================================================================== */
import { useId } from 'react';

const NAVY = '#0E2357', BODY = '#1747A6', ACTION = '#1A5FD6', LIT = '#5A8FEA';
const DISC = '#E3EDFD', SEA = '#BCD3FA', SHADOW = '#D3E0F7', EDGE = '#C4D4F2', BAR = '#9FB3D9';
const LAND = '#8FDDF2', SHORE = '#4CCFF2', CYAN = '#0A8DB8', BEAM = '#C8F0FA', W = '#FFFFFF';
const HEART = 'M12 20.3c-.3 0-.6-.1-.8-.3C7.5 16.9 3 13.1 3 8.9 3 6.1 5.1 4 7.8 4c1.7 0 3.2.9 4.2 2.3C13 4.9 14.5 4 16.2 4 18.9 4 21 6.1 21 8.9c0 4.2-4.5 8-8.2 11.1-.2.2-.5.3-.8.3z';
const dots = { fill: 'none', stroke: NAVY, strokeWidth: 3, strokeLinecap: 'round' as const, strokeDasharray: '0.1 9' };

export default function TripsArt({ variant = 'trips', className }: { variant?: 'trips' | 'saved'; className?: string }) {
  const clip = `disc-${useId().replace(/:/g, '')}`;
  return (
    <svg className={className} viewBox="0 0 400 280" aria-hidden="true" focusable="false">
      <defs><clipPath id={clip}><circle cx="200" cy="138" r="116" /></clipPath></defs>
      <circle cx="200" cy="138" r="116" fill={DISC} />
      <g clipPath={`url(#${clip})`}>
        <rect x="60" y="166" width="290" height="120" fill={SEA} />
        <g stroke={W} strokeWidth="3" strokeLinecap="round"><path d="M216 182h14" /><path d="M244 196h30" /><path d="M290 184h12" /></g>
        <g fill={W}><circle cx="112" cy="98" r="8" /><circle cx="123" cy="93" r="11" /><rect x="102" y="96" width="38" height="10" rx="5" /></g>
        <g fill={W}><circle cx="160" cy="108" r="5.5" /><circle cx="169" cy="104" r="7.5" /><rect x="153" y="106" width="26" height="7.5" rx="3.75" /></g>
      </g>
      {/* the headland and its lighthouse: where the line lands */}
      <path d="M222 167C236 148 254 136 276 136C296 136 308 150 312 167Z" fill={LAND} />
      <path d="M252 167C264 158 278 154 292 156C302 157 308 162 311 167Z" fill={SHORE} />
      <path d="M276 107.5L300 99.5V115.5Z" fill={BEAM} />
      <path d="M276 107.5L252 99.5V115.5Z" fill={BEAM} />
      <circle cx="276" cy="107.5" r="8.5" fill={LAND} />
      <path d="M270 137h12l-1.8-26h-8.4z" fill={NAVY} />
      <rect x="271.7" y="120" width="8.6" height="5" fill={W} />
      <rect x="271.1" y="104" width="9.8" height="7" rx="1.5" fill={W} />
      <rect x="273.1" y="105.5" width="5.8" height="4" rx="1" fill={CYAN} />
      <path d="M269.5 104l6.5-6 6.5 6z" fill={NAVY} />
      {/* the landfall line, the plane on it */}
      <path d="M70 148C92 84 160 44 222 54" {...dots} />
      <path d="M252 68C262 73 269 81 273 90" {...dots} />
      <circle cx="70" cy="148" r="5" fill={W} stroke={NAVY} strokeWidth="3" />
      <g transform="translate(237 59) rotate(22) scale(1.15)">
        <path d="M-16 -2.6H10C14 -2.6 17 -1.4 17 0S14 2.6 10 2.6H-16Z" fill={ACTION} />
        <path d="M-2 -2L-10 -15H-5L6 -2Z" fill={BODY} />
        <path d="M-2 2L-10 15H-5L6 2Z" fill={BODY} />
        <path d="M-14 -2L-18 -9H-14.5L-10 -2Z" fill={BODY} />
        <path d="M-14 2L-18 9H-14.5L-10 2Z" fill={BODY} />
      </g>
      {/* the suitcase */}
      <ellipse cx="204" cy="257" rx="126" ry="7" fill={SHADOW} />
      <path d="M138 154V140a10 10 0 0 1 10-10h18a10 10 0 0 1 10 10v14" fill="none" stroke={NAVY} strokeWidth="7" />
      <circle cx="128" cy="253" r="6.5" fill={NAVY} />
      <circle cx="186" cy="253" r="6.5" fill={NAVY} />
      <rect x="108" y="150" width="98" height="102" rx="14" fill={ACTION} />
      <path d="M192 150a14 14 0 0 1 14 14v74a14 14 0 0 1 -14 14z" fill={BODY} />
      <rect x="127" y="150" width="9" height="102" fill={BODY} />
      <rect x="171" y="150" width="9" height="102" fill={BODY} />
      <rect x="115" y="160" width="6" height="38" rx="3" fill={LIT} />
      <rect x="108" y="200" width="98" height="5" fill={BODY} />
      <path d="M173 135C186 138 194 150 197 160" fill="none" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(201 180) rotate(-10)">
        <path d="M-12 -18L-4 -24H4L12 -18V18A4 4 0 0 1 8 22H-8A4 4 0 0 1 -12 18Z" fill={W} />
        <circle cx="0" cy="-15" r="3.4" fill={CYAN} />
        {variant === 'saved'
          ? <><path transform="translate(-7.5 -6) scale(.625)" d={HEART} fill={ACTION} /><rect x="-7" y="10" width="14" height="4" rx="2" fill={BAR} /></>
          : <><rect x="-7" y="-4" width="14" height="4" rx="2" fill={NAVY} /><rect x="-7" y="4" width="10" height="4" rx="2" fill={BAR} /></>}
      </g>
      {variant === 'saved' ? (
        <>
          {/* a postcard kept, with its heart */}
          <g transform="translate(266 220) rotate(6)">
            <rect x="-41" y="-35" width="86" height="76" rx="6" fill={EDGE} />
            <rect x="-44" y="-38" width="86" height="76" rx="6" fill={W} />
            <rect x="-37" y="-31" width="72" height="50" rx="3" fill={DISC} />
            <path d="M-37 3H35V16a3 3 0 0 1 -3 3H-34a3 3 0 0 1 -3 -3Z" fill={SEA} />
            <path d="M-6 3C2 -8 12 -13 22 -13C30 -13 34 -8 35 -4V3Z" fill={LAND} />
            <circle cx="-22" cy="-17" r="5" fill={W} />
            <rect x="-37" y="25" width="34" height="4" rx="2" fill={BAR} />
          </g>
          <circle cx="306" cy="190" r="17" fill={ACTION} />
          <path transform="translate(296.4 181) scale(.8)" d={HEART} fill={W} />
        </>
      ) : (
        /* a boarding pass */
        <g transform="translate(270 226) rotate(-7)">
          <rect x="-50" y="-29" width="104" height="62" rx="8" fill={EDGE} />
          <rect x="-53" y="-32" width="104" height="62" rx="8" fill={W} />
          <path d="M-53 -24a8 8 0 0 1 8 -8h88a8 8 0 0 1 8 8v6h-104z" fill={NAVY} />
          <circle cx="-43" cy="-25" r="2.6" fill={SHORE} />
          <rect x="-43" y="-9" width="18" height="9" rx="2" fill={NAVY} />
          <rect x="-7" y="-9" width="18" height="9" rx="2" fill={NAVY} />
          <path d="M-20 -4.5h8" stroke={BAR} strokeWidth="3" strokeLinecap="round" />
          <rect x="-43" y="7" width="28" height="4" rx="2" fill={BAR} />
          <rect x="-43" y="15" width="18" height="4" rx="2" fill={BAR} />
          <path d="M19 -12V24" stroke={EDGE} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="3 5" />
          <circle cx="35" cy="-1" r="6" fill={CYAN} />
          <rect x="27" y="12" width="16" height="4" rx="2" fill={BAR} />
        </g>
      )}
    </svg>
  );
}
