import { test, expect } from '@playwright/test';
import { PAGES, guard } from './helpers';

for (const locale of ['ar', 'en']) {
  test(`no horizontal overflow on phones (${locale})`, async ({ page }) => {
    test.setTimeout(180_000);
    await guard(page);
    const wide: string[] = [];
    for (const p of PAGES) {
      await page.goto(`/${locale}${p}`);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (over > 1) wide.push(`${p}: +${over}px`);
    }
    expect(wide, wide.join('\n')).toEqual([]);
  });
}
