/* POST /api/help/feedback { article, helpful }
   "Was this article helpful?" (design/refine-r5.md 10.6). Logs the vote and answers 204. No personal
   data is kept and no cookie is set; an unknown article slug is a 404. 20 votes an hour per address. */
import { z } from 'zod';
import { rateLimit, readJson, route } from '@/server/http';
import { notFound } from '@/server/errors';
import { log } from '@/server/log';
import { isArticleSlug } from '@/lib/help/content';

export const dynamic = 'force-dynamic';

const Body = z.object({ article: z.string().max(80), helpful: z.boolean() });

export const POST = route(async (ctx) => {
  const { article, helpful } = await readJson(ctx.req, Body);
  if (!isArticleSlug(article)) throw notFound();
  await rateLimit(ctx, 'help-feedback', 20, 3600);
  log.info('help.feedback', { article, helpful });
  return new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
});
