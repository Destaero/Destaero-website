/* =====================================================================
   Landfall: hand the browser the names the server knew (round 6)
   The server keeps the names suppliers sent (lib/travel/registry.ts) from
   earlier searches, so it may render "London" for STN while the browser,
   on its first render, knows only the code: a hydration mismatch (seen on
   LHR to STN). A page renders <Names dict={dictFor(codes, [])} /> before
   anything that shows those codes; it registers them during render, so
   the browser's first render uses the same names as the server's.
   ===================================================================== */
'use client';
import { registerDict, type Dict } from '@/lib/travel/registry';

export default function Names({ dict }: { dict: Dict }) {
  registerDict(dict);
  return null;
}
