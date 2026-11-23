/* Your account (group H, round 6): sections as hash routes (#profile, #details, #travelers,
   #communications, #payments, #security, #help). Copy: landfall/content/copy.md, Profile. noindex (layout). */
import type { Metadata } from 'next';
import Profile from '@/components/account/Profile';

export const metadata: Metadata = { title: 'Your account' };
export default function Page() { return <div className="t-page t-account"><Profile /></div>; }
