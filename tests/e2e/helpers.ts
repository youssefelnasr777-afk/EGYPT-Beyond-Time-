import type { Page } from '@playwright/test';

export const PAGES = [
  '', '/civilization', '/civilization/history', '/civilization/pharaohs', '/civilization/pyramids-sphinx', '/civilization/temples', '/civilization/hieroglyphs', '/civilization/discoveries',
  '/timeline', '/culture', '/map', '/modern-egypt', '/egypt-saudi', '/gallery', '/challenge', '/egybot', '/sources',
  '/travel', '/travel/places', '/travel/places/giza-pyramids', '/travel/places/abu-simbel', '/travel/places/gem', '/travel/tickets', '/travel/planner', '/travel/budget', '/travel/guide', '/travel/map',
];

/** Blocks remote photos (not reachable from the test sandbox) and collects real page errors. */
export async function guard(page: Page) {
  const errors: string[] = [];
  await page.route(/wikimedia\.org/, (r) => r.abort());
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|net::/.test(m.text())) errors.push(`console: ${m.text()}`);
  });
  return errors;
}
