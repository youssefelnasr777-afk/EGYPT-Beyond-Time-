import { describe, expect, it } from 'vitest';
import { buildPlan, estimateCost, ticketPrice, convertUsd } from '@/lib/planner';
import { places, CITIES } from '@/content/places';
import { prices } from '@/content/prices';
import { travelCosts, exchangeRates } from '@/content/guide';
import { toGlyphs } from '@/lib/hieroglyphs';

const P = places.map((p) => ({ ...p, featured: !!p.featured }));
const PR = prices.map((p) => ({ ...p, currency: p.currency ?? 'EGP' }));

describe('trip planner', () => {
  it('creates exactly the requested number of days', () => {
    for (const days of [2, 3, 5, 7, 10, 14]) {
      const plan = buildPlan({ days, tier: 'mid', interests: ['history'], cities: [], audience: 'foreign', travelers: 2 }, P, CITIES);
      expect(plan).toHaveLength(days);
      expect(plan.map((d) => d.day)).toEqual(Array.from({ length: days }, (_, i) => i + 1));
    }
  });
  it('never schedules the same place twice and respects chosen cities', () => {
    const plan = buildPlan({ days: 6, tier: 'budget', interests: ['history', 'beach'], cities: ['luxor', 'aswan'], audience: 'foreign', travelers: 1 }, P, CITIES);
    const visits = plan.flatMap((d) => d.items.flatMap((i) => (i.kind === 'visit' ? [i.slug] : [])));
    expect(new Set(visits).size).toBe(visits.length);
    expect(new Set(plan.map((d) => d.city))).toEqual(new Set(['luxor', 'aswan', 'cairo']));
  });
  it('follows a geographic route (Luxor before Aswan before the Red Sea)', () => {
    const plan = buildPlan({ days: 11, tier: 'mid', interests: ['history', 'beach', 'diving'], cities: [], audience: 'foreign', travelers: 2 }, P, CITIES);
    const order = [...new Set(plan.map((d) => d.city))];
    expect(order[0]).toBe('cairo');
    if (order.includes('luxor') && order.includes('aswan')) expect(order.indexOf('luxor')).toBeLessThan(order.indexOf('aswan'));
  });
  it('beach lovers get beach destinations', () => {
    const plan = buildPlan({ days: 8, tier: 'mid', interests: ['beach', 'diving'], cities: [], audience: 'foreign', travelers: 2 }, P, CITIES);
    expect(plan.some((d) => d.city === 'hurghada' || d.city === 'sharm')).toBe(true);
  });
});

describe('prices & costs', () => {
  it('reads official prices by audience with sensible fallbacks', () => {
    expect(ticketPrice(PR, 'giza-pyramids', 'foreign')).toBe(700);
    expect(ticketPrice(PR, 'giza-pyramids', 'egyptian_student')).toBe(30);
    expect(ticketPrice(PR, 'giza-pyramids', 'arab')).toBe(700); // falls back to foreign
    expect(ticketPrice(PR, 'nmec', 'arab')).toBe(550);
    expect(ticketPrice(PR, 'dahab', 'foreign')).toBe(0); // no ticket
  });
  it('estimates costs consistently', () => {
    const c = estimateCost({ nights: 4, travelers: 2, tier: 'mid', audience: 'foreign', sites: ['giza-pyramids', 'karnak'], activities: ['felucca'], transfers: 1 }, PR, travelCosts, exchangeRates);
    expect(c.tickets).toBeCloseTo(((700 + 600) * 2) / exchangeRates.USD, 5);
    expect(c.hotel).toBe(90 * 1 * 4);
    expect(c.activities).toBe(15 * 2);
    expect(c.total).toBeCloseTo(c.tickets + c.hotel + c.food + c.transport + c.activities, 6);
    expect(c.perPerson).toBeCloseTo(c.total / 2, 6);
  });
  it('converts currencies via EGP', () => {
    expect(convertUsd(10, 'EGP', exchangeRates)).toBeCloseTo(543, 5);
    expect(convertUsd(10, 'SAR', exchangeRates)).toBeCloseTo(543 / 14.48, 5);
  });
});

describe('hieroglyph names', () => {
  it('handles English digraphs and Arabic letters', () => {
    expect(toGlyphs('Shady')).toEqual(['𓈙', '𓄿', '𓂧', '𓇌']);
    expect(toGlyphs('نور')).toEqual(['𓈖', '𓅱', '𓂋']);
    expect(toGlyphs('أحمد')).toHaveLength(4);
    expect(toGlyphs('123 !')).toEqual([]);
    expect(toGlyphs('a'.repeat(40))).toHaveLength(14);
  });
});

describe('content integrity', () => {
  it('every price points to an existing place and every place has valid coordinates', () => {
    const slugs = new Set(places.map((p) => p.slug));
    for (const p of prices) expect(slugs.has(p.placeSlug), p.placeSlug).toBe(true);
    for (const p of places) {
      expect(p.lat).toBeGreaterThan(21.9); expect(p.lat).toBeLessThan(31.7);
      expect(p.lng).toBeGreaterThan(24.6); expect(p.lng).toBeLessThan(37);
      expect(CITIES[p.city], p.slug).toBeDefined();
    }
  });
});
