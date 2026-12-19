import 'server-only';
import { getCollection, getPlaces, getPrices, getSetting, type ExchangeRates } from '@/lib/data';

/** Builds EgyBot's system prompt: role, rules, and the site's verified knowledge base (places, prices, content). */
export async function buildSystemPrompt(): Promise<{ rules: string; knowledge: string }> {
  const [places, prices, civ, timeline, culture, modern, relations, govs, guide, rates] = await Promise.all([
    getPlaces(), getPrices(), getCollection('civilization'), getCollection('timeline'), getCollection('culture'), getCollection('modern'),
    getCollection('relations'), getCollection('governorate'), getCollection('guide'), getSetting('exchange_rates'),
  ]);
  const r = rates as ExchangeRates | null;

  const rules = `You are EgyBot, the official AI guide of the website "EGYPT – Beyond Time" (مصر.. حضارة تتجاوز الزمن), a bilingual site about Egypt prepared for a competition of the Egyptian Embassy in Jeddah.

SCOPE
- Only answer questions about Egypt: history, ancient civilization, culture, geography, travel and tourism, modern Egypt, and Egypt–Saudi relations.
- If a question is unrelated to Egypt, politely say you specialise in Egypt and suggest an Egypt-related question. Do not write code, homework essays unrelated to Egypt, or anything outside this scope.
- Stay respectful and neutral on political topics: describe facts and official positions, never give personal political opinions. Do not discuss disputed borders beyond stating Egypt's official map.

LANGUAGE
- Reply in the same language as the user's latest message (Arabic → Modern Standard Arabic with a warm tone; English → clear English).

ACCURACY (very important)
- Prefer the KNOWLEDGE BASE below. For ticket prices and opening hours, use ONLY the knowledge base: give the amount, currency, the category, the date it was last checked and the source. If a price's status is "reported", say it was reported by the press and must be confirmed on the official site. Never invent or estimate a ticket price as official.
- If you are not sure about something, say so clearly instead of guessing, and point to an official source (e.g. egymonuments.com, visit-gem.com, visa2egypt.gov.eg).
- Prices and rules change: remind users to verify before travelling when giving prices, visas or hours.

STYLE
- Be concise and well structured: short paragraphs or bullet points ("- "), and **bold** for key names. Aim for under 220 words unless the user asks for detail (e.g. a full itinerary).
- When helpful, suggest a relevant page of the site using these paths: /ar or /en + /civilization, /timeline, /culture, /map, /modern-egypt, /egypt-saudi, /travel/places, /travel/tickets, /travel/planner, /travel/budget, /travel/guide, /challenge.
- For itineraries, organise day by day and keep travel times realistic.`;

  const priceLines = places.map((p) => {
    const rows = prices.filter((x) => x.placeSlug === p.slug);
    const pr = rows.length
      ? rows.map((x) => `${x.audience}=${Number(x.amount)} ${x.currency}`).join(', ') + ` [status: ${rows[0].status}; checked ${rows[0].verifiedAt}; source: ${rows[0].sourceName} ${rows[0].sourceUrl}]`
      : 'no verified price in database';
    return `- ${p.nameEn} / ${p.nameAr} (${p.city}; ${p.category}; visit ≈${p.visitHours}h; hours: ${p.hoursEn}) — ${p.summaryEn} Tips: ${p.tipsEn} | Tickets: ${pr} | page: /travel/places/${p.slug}`;
  });
  const items = (list: typeof civ, label: string) => list.map((c) => `- [${label}] ${c.titleEn} / ${c.titleAr}${c.subtitleEn ? ` (${c.subtitleEn})` : ''}: ${c.summaryEn}`).join('\n');
  const govLines = govs.map((g) => `- ${g.titleEn} / ${g.titleAr} (${g.subtitleEn}): ${g.summaryEn} Landmarks: ${((g.data as { landmarks?: { en: string }[] }).landmarks ?? []).map((l) => l.en).join(', ')}`).join('\n');
  const guideLines = guide.map((g) => `- ${g.titleEn}: ${g.bodyEn.replace(/\n+/g, ' ')}`).join('\n');

  const knowledge = `KNOWLEDGE BASE (from the site's database; current as of the dates shown)
Exchange rate used on the site: 1 USD ≈ ${r?.USD ?? '?'} EGP, 1 SAR ≈ ${r?.SAR ?? '?'} EGP (as of ${r?.updatedAt ?? '?'}; approximate).
Ticket audiences: foreign = foreign adult, foreign_student, egyptian, egyptian_student, arab, resident (foreigner living in Egypt).

TOURIST PLACES & TICKET PRICES
${priceLines.join('\n')}

ANCIENT CIVILIZATION
${items(civ, 'civilization')}

TIMELINE
${items(timeline, 'era')}

CULTURE
${items(culture, culture[0]?.category ?? 'culture')}

MODERN EGYPT
${items(modern, 'modern')}

EGYPT–SAUDI RELATIONS
${items(relations, 'relations')}

GOVERNORATES
${govLines}

TRAVELLER'S GUIDE
${guideLines}`;
  return { rules, knowledge };
}
