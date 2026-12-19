import { test, expect } from '@playwright/test';
import { PAGES, guard } from './helpers';

for (const locale of ['ar', 'en'] as const) {
  for (const p of PAGES) {
    test(`renders /${locale}${p}`, async ({ page }) => {
      const errors = await guard(page);
      const res = await page.goto(`/${locale}${p}`);
      expect(res?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('html')).toHaveAttribute('dir', locale === 'ar' ? 'rtl' : 'ltr');
      await expect(page.locator('h1').first()).toBeVisible();
      expect(await page.locator('h1').count()).toBeGreaterThanOrEqual(1);
      // SEO basics
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`/${locale}${p}$`));
      await expect(page.locator('link[rel="alternate"][hreflang="ar"]')).toHaveCount(1);
      expect((await page.title()).length).toBeGreaterThan(5);
      await page.waitForTimeout(300);
      expect(errors, errors.join('\n')).toEqual([]);
    });
  }
}

test('every internal link resolves (no 404s)', async ({ page, request }) => {
  test.setTimeout(240_000);
  await guard(page);
  const seen = new Set<string>();
  const bad: string[] = [];
  for (const locale of ['ar', 'en']) {
    for (const p of PAGES) {
      await page.goto(`/${locale}${p}`);
      const hrefs = await page.$$eval('a[href^="/"]', (as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!));
      for (const h of hrefs) {
        const url = h.split('#')[0];
        if (!url || seen.has(url)) continue;
        seen.add(url);
        const r = await request.get(url, { maxRedirects: 3 });
        if (r.status() >= 400) bad.push(`${url} → ${r.status()} (on /${locale}${p})`);
      }
    }
  }
  console.log(`checked ${seen.size} unique internal links`);
  expect(bad, bad.join('\n')).toEqual([]);
});

test('unknown page shows the styled 404', async ({ page }) => {
  await guard(page);
  const res = await page.goto('/ar/this-page-does-not-exist');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('404')).toBeVisible();
  await page.getByRole('link', { name: 'العودة للرئيسية' }).click();
  await expect(page).toHaveURL(/\/ar$/);
});

test('robots.txt and sitemap.xml', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Disallow: /admin');
  const sm = await (await request.get('/sitemap.xml')).text();
  expect(sm).toContain('/ar/travel/tickets');
  expect(sm).toContain('/en/civilization/hieroglyphs');
});

test('security headers are set', async ({ request }) => {
  const r = await request.get('/en');
  const h = r.headers();
  expect(h['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(h['x-content-type-options']).toBe('nosniff');
  expect(h['x-frame-options']).toBe('DENY');
  expect(h['x-powered-by']).toBeUndefined();
});
