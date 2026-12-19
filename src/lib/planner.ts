/** Pure trip-planning & cost logic (shared by the planner, the cost calculator and unit tests). */

export type Tier = 'budget' | 'mid' | 'luxury';
export type Audience = 'foreign' | 'foreign_student' | 'egyptian' | 'egyptian_student' | 'arab' | 'resident';
export type PPlace = { slug: string; city: string; category: string; interests: string[]; visitHours: number; featured: boolean };
export type PPrice = { placeSlug: string; audience: string; amount: number; currency: string };
export type CityMeta = Record<string, { minDays: number; maxDays: number; order: number }>;
export type Costs = { tiers: Record<Tier, { hotel: number; food: number; local: number }>; transfer: Record<Tier, number>; activities: { key: string; price: number }[] };
export type Rates = { USD: number; SAR: number; EGP: number };

export type PlanInput = { days: number; tier: Tier; interests: string[]; cities: string[]; audience: Audience; travelers: number };
export type PlanItem = { kind: 'travel'; city: string } | { kind: 'visit'; slug: string; hours: number } | { kind: 'free' };
export type PlanDay = { day: number; city: string; items: PlanItem[] };

const ROUTE: Record<string, number> = { cairo: 0, alexandria: 1, siwa: 2, oases: 3, luxor: 4, aswan: 5, hurghada: 6, sharm: 7 };
const DAY_HOURS = 7;
const CATEGORY_INTEREST: Record<string, string> = { ancient: 'history', museum: 'museums', islamic: 'architecture', coptic: 'history', beach: 'beach', nature: 'nature', modern: 'architecture' };

export function placeScore(p: PPlace, interests: string[]): number {
  const set = new Set(interests);
  let s = p.interests.filter((i) => set.has(i)).length * 2;
  if (set.has(CATEGORY_INTEREST[p.category])) s += 2;
  if (p.featured) s += 1;
  return s;
}

export function buildPlan(input: PlanInput, places: PPlace[], cityMeta: CityMeta): PlanDay[] {
  const days = Math.max(1, Math.min(21, Math.round(input.days)));
  const byCity = new Map<string, PPlace[]>();
  for (const p of places) {
    if (!cityMeta[p.city]) continue;
    byCity.set(p.city, [...(byCity.get(p.city) ?? []), p]);
  }
  const cityScore = (c: string) =>
    (byCity.get(c) ?? []).reduce((a, p) => a + placeScore(p, input.interests), 0) / Math.sqrt(byCity.get(c)?.length || 1) +
    (input.cities.includes(c) ? 100 : 0) + (c === 'cairo' ? 6 : 0);

  // 1) choose cities: Cairo first (main arrival hub), then best scoring that fit
  const candidates = [...byCity.keys()].sort((a, b) => cityScore(b) - cityScore(a));
  const chosen: string[] = [];
  let left = days;
  const want = (c: string) => input.cities.length === 0 || input.cities.includes(c) || c === 'cairo';
  if (byCity.has('cairo') && (input.cities.length === 0 || input.cities.includes('cairo') || days >= 4)) {
    chosen.push('cairo');
    left -= Math.min(cityMeta.cairo.minDays, days);
  }
  for (const c of candidates) {
    if (chosen.includes(c)) continue;
    if (!want(c)) continue;
    if (!input.cities.includes(c) && cityScore(c) <= 0) continue;
    const need = cityMeta[c].minDays;
    if (left >= need) { chosen.push(c); left -= need; }
  }
  if (!chosen.length) chosen.push(candidates[0] ?? 'cairo');

  // 2) allocate days, then spread leftovers by score up to maxDays
  const alloc: Record<string, number> = {};
  for (const c of chosen) alloc[c] = Math.min(cityMeta[c].minDays, days);
  let total = Object.values(alloc).reduce((a, b) => a + b, 0);
  while (total > days) { const c = chosen[chosen.length - 1]; alloc[c]--; total--; if (alloc[c] <= 0) { chosen.pop(); delete alloc[c]; } }
  const byScore = [...chosen].sort((a, b) => cityScore(b) - cityScore(a));
  let guard = 0;
  while (total < days && guard++ < 100) {
    const c = byScore.find((x) => alloc[x] < cityMeta[x].maxDays) ?? byScore[0];
    alloc[c]++; total++;
  }

  // 3) route order
  const route = [...chosen].sort((a, b) => (ROUTE[a] ?? 9) - (ROUTE[b] ?? 9));

  // 4) fill days with visits
  const plan: PlanDay[] = [];
  let dayNo = 1;
  route.forEach((city, ci) => {
    const queue = [...(byCity.get(city) ?? [])].sort((a, b) => placeScore(b, input.interests) - placeScore(a, input.interests));
    for (let d = 0; d < alloc[city]; d++) {
      const items: PlanItem[] = [];
      let cap = DAY_HOURS;
      if (d === 0 && ci > 0) { items.push({ kind: 'travel', city }); cap = 4; }
      for (let i = 0; i < queue.length && cap > 0; ) {
        const p = queue[i];
        const h = Math.min(p.visitHours, DAY_HOURS);
        if (h <= cap || (cap === DAY_HOURS && h >= DAY_HOURS)) {
          items.push({ kind: 'visit', slug: p.slug, hours: h });
          cap -= h;
          queue.splice(i, 1);
        } else i++;
      }
      if (cap >= 3 || !items.some((x) => x.kind === 'visit')) items.push({ kind: 'free' });
      plan.push({ day: dayNo++, city, items });
    }
  });
  return plan;
}

/** Ticket price in EGP for a place and audience, falling back to the general foreign price. */
export function ticketPrice(prices: PPrice[], slug: string, audience: Audience): number {
  const rows = prices.filter((p) => p.placeSlug === slug && (p.currency ?? 'EGP') === 'EGP');
  const order: string[] = audience === 'arab' ? ['arab', 'foreign'] : audience === 'resident' ? ['resident', 'foreign'] : [audience, 'foreign'];
  for (const a of order) { const r = rows.find((x) => x.audience === a); if (r) return r.amount; }
  return 0;
}

export type CostBreakdown = { tickets: number; hotel: number; food: number; transport: number; activities: number; total: number; perPerson: number };

/** All amounts in USD. Accommodation assumes shared rooms (2 people) when travelling with others. */
export function estimateCost(o: { nights: number; travelers: number; tier: Tier; audience: Audience; sites: string[]; activities: string[]; transfers: number }, prices: PPrice[], costs: Costs, rates: Rates): CostBreakdown {
  const n = Math.max(1, o.travelers);
  const t = costs.tiers[o.tier];
  const rooms = Math.ceil(n / 2);
  const ticketsEgp = o.sites.reduce((a, s) => a + ticketPrice(prices, s, o.audience), 0) * n;
  const tickets = ticketsEgp / rates.USD;
  const hotel = t.hotel * rooms * Math.max(0, o.nights);
  const days = Math.max(1, o.nights + 1);
  const food = t.food * n * days;
  const transport = t.local * n * days + costs.transfer[o.tier] * n * Math.max(0, o.transfers);
  const activities = o.activities.reduce((a, k) => a + (costs.activities.find((x) => x.key === k)?.price ?? 0), 0) * n;
  const total = tickets + hotel + food + transport + activities;
  return { tickets, hotel, food, transport, activities, total, perPerson: total / n };
}

export function convertUsd(usd: number, to: 'USD' | 'EGP' | 'SAR', rates: Rates) {
  if (to === 'USD') return usd;
  const egp = usd * rates.USD;
  return to === 'EGP' ? egp : egp / rates.SAR;
}

export function formatMoney(v: number, cur: 'USD' | 'EGP' | 'SAR', locale: 'ar' | 'en') {
  return new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-US', { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(Math.round(v));
}
