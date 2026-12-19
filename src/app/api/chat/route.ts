import { z } from 'zod';
import Anthropic from '@anthropic-ai/sdk';
import { buildSystemPrompt } from '@/lib/server/egybot';
import { clientKey, rateLimit } from '@/lib/server/rate-limit';
import { getPlaces, getPrices } from '@/lib/data';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const Body = z.object({
  locale: z.enum(['ar', 'en']),
  messages: z
    .array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().trim().min(1).max(4000) }))
    .min(1)
    .max(12)
    .refine((m) => m[m.length - 1].role === 'user' && m[m.length - 1].content.length <= 1500, 'last message must be a short user message'),
});

const enc = new TextEncoder();
const text = (s: string, status = 200) => new Response(s, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });

export async function POST(req: Request) {
  // Same-origin only (blocks other sites from spending the API budget through visitors' browsers)
  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== req.headers.get('host')) return text('forbidden', 403);

  let body: z.infer<typeof Body>;
  try {
    body = Body.parse(await req.json());
  } catch {
    return text('bad request', 400);
  }

  const limit = Number(process.env.CHAT_RATE_LIMIT || 30);
  if (!(await rateLimit(clientKey(req.headers, 'chat'), limit, 3600))) return text('rate limited', 429);

  // Test mode: deterministic answer grounded on the database (used by automated end-to-end tests)
  if (process.env.EGYBOT_MOCK === '1') {
    const [places, prices] = await Promise.all([getPlaces(), getPrices()]);
    const giza = prices.find((p) => p.placeSlug === 'giza-pyramids' && p.audience === 'foreign');
    const ans = body.locale === 'ar'
      ? `**وضع الاختبار:** قاعدة المعرفة تحتوي ${places.length} مكانًا. سعر دخول هضبة الأهرامات للأجانب ${Number(giza?.amount)} جنيه (آخر مراجعة ${giza?.verifiedAt}).`
      : `**Test mode:** the knowledge base has ${places.length} places. Giza Plateau entry for foreigners is ${Number(giza?.amount)} EGP (checked ${giza?.verifiedAt}).`;
    return new Response(new ReadableStream({ start(c) { for (const w of ans.split(/(?<= )/)) c.enqueue(enc.encode(w)); c.close(); } }), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return text('assistant not configured', 503);

  const { rules, knowledge } = await buildSystemPrompt();
  const client = new Anthropic({ apiKey });
  const model = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5';

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const s = client.messages.stream({
          model,
          max_tokens: 1200,
          system: [
            { type: 'text', text: rules },
            { type: 'text', text: knowledge, cache_control: { type: 'ephemeral' } },
            { type: 'text', text: `The user is browsing the ${body.locale === 'ar' ? 'Arabic (/ar)' : 'English (/en)'} version of the site. Today is ${new Date().toISOString().slice(0, 10)}.` },
          ],
          messages: body.messages,
        });
        for await (const ev of s) {
          if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta') controller.enqueue(enc.encode(ev.delta.text));
        }
      } catch (e) {
        console.error('[egybot]', e instanceof Error ? e.message : e);
        controller.enqueue(enc.encode(body.locale === 'ar' ? '\n\nعذرًا، حدث خطأ أثناء الاتصال بالمساعد. حاول مرة أخرى.' : '\n\nSorry, something went wrong reaching the assistant. Please try again.'));
      } finally {
        controller.close();
      }
    },
  });
  return new Response(stream, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
}
