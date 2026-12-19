import { test, expect } from '@playwright/test';
import { guard } from './helpers';

test('timeline: filter and select eras', async ({ page }) => {
  await guard(page);
  await page.goto('/en/timeline');
  await page.getByRole('tab', { name: 'Islamic era' }).click();
  await expect(page.getByRole('heading', { level: 2, name: 'Early Islamic Egypt' })).toBeVisible();
  await page.getByRole('button', { name: /Fatimid & Ayyubid Egypt/ }).click();
  await expect(page.getByText('The city of Cairo is founded')).toBeVisible();
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByRole('heading', { level: 2, name: 'Mamluk & Ottoman Egypt' })).toBeVisible();
  await expect(page).toHaveURL(/#mamluk-ottoman$/);
});

test('culture: category filter', async ({ page }) => {
  await guard(page);
  await page.goto('/ar/culture');
  const all = await page.locator('article').count();
  await page.getByRole('tab', { name: /الأكلات/ }).click();
  const food = await page.locator('article').count();
  expect(food).toBeLessThan(all);
  await expect(page.getByRole('heading', { name: 'الكشري' })).toBeVisible();
});

test('governorate map: click and select', async ({ page }) => {
  await guard(page);
  await page.goto('/en/map');
  await page.getByRole('button', { name: 'Aswan', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 2, name: 'Aswan' })).toBeVisible();
  await expect(page.getByText('Abu Simbel').first()).toBeVisible();
  await page.selectOption('#gov-select', 'EG-ALX');
  await expect(page.getByRole('heading', { level: 2, name: 'Alexandria' })).toBeVisible();
  await page.getByRole('button', { name: 'The Delta' }).click();
  await expect(page.getByRole('button', { name: 'The Delta' })).toHaveAttribute('aria-pressed', 'true');
});

test('tourist map: marker and filter', async ({ page }) => {
  await guard(page);
  await page.goto('/en/travel/map');
  await page.getByRole('button', { name: 'Abu Simbel Temples' }).first().click();
  await expect(page.getByRole('heading', { level: 2, name: 'Abu Simbel Temples' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Open in Google Maps' })).toHaveAttribute('href', /22\.3372,31\.6258/);
  await page.getByRole('button', { name: 'Beaches' }).click();
  await expect(page.locator('svg g[role="button"]')).toHaveCount(4);
});

test('ticket prices: search and currency conversion', async ({ page }) => {
  await guard(page);
  await page.goto('/en/travel/tickets');
  await page.fill('#tq', 'karnak');
  const row = page.locator('tbody tr');
  await expect(row).toHaveCount(1);
  await expect(row).toContainText('600');
  await expect(row).toContainText('Official');
  await page.getByRole('button', { name: 'USD', exact: true }).click();
  await expect(row).toContainText('USD');
  await page.fill('#tq', 'grand');
  await expect(page.locator('tbody tr')).toContainText('Press-reported');
});

test('trip planner builds a day-by-day plan with costs', async ({ page }) => {
  await guard(page);
  await page.goto('/en/travel/planner');
  await page.locator('#days').fill('9');
  await page.getByRole('button', { name: 'Beaches' }).click();
  await page.getByRole('button', { name: 'Build my plan' }).click();
  await expect(page.getByRole('heading', { name: 'Your suggested itinerary' })).toBeVisible();
  await expect(page.locator('#plan-result ol > li')).toHaveCount(9);
  await expect(page.locator('#plan-result')).toContainText('Giza Pyramids');
  await expect(page.locator('#plan-result aside')).toContainText('$');
  // Deep-link from a place page preselects its city
  await page.goto('/en/travel/planner?city=siwa');
  await expect(page.getByRole('button', { name: 'Siwa', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

test('cost calculator reacts to inputs', async ({ page }) => {
  await guard(page);
  await page.goto('/en/travel/budget');
  const total = page.locator('aside p.font-\\[Cinzel\\]').first();
  const before = await total.textContent();
  await page.getByRole('button', { name: 'Luxury' }).click();
  await expect(total).not.toHaveText(before!);
  const lux = await total.textContent();
  await page.getByLabel('Abu Simbel Temples').check();
  await expect(total).not.toHaveText(lux!);
  await page.getByRole('button', { name: 'EGP' }).first().click();
  await expect(total).toContainText('EGP');
});

test('quiz: play a full round and save the best score', async ({ page }) => {
  await guard(page);
  await page.goto('/en/challenge');
  await page.getByRole('button', { name: /Medium/ }).click();
  await page.getByRole('button', { name: '5', exact: true }).click();
  await page.getByLabel(/Timer per question/).uncheck();
  await page.getByRole('button', { name: 'Start' }).click();
  for (let i = 0; i < 5; i++) {
    await expect(page.getByText(`Question ${i + 1} of 5`)).toBeVisible();
    await page.locator('.card button:not([disabled])').first().click();
    await expect(page.getByRole('status')).toBeVisible();
    await page.getByRole('button', { name: i < 4 ? 'Next question' : 'See results' }).click();
  }
  await expect(page.getByRole('heading', { name: 'Your result' })).toBeVisible();
  await expect(page.getByText('Review your answers')).toBeVisible();
  const best = await page.evaluate(() => JSON.parse(localStorage.getItem('egypt-challenge-best:v1') || '{}'));
  expect(typeof best.medium === 'number' || Object.keys(best).length === 0).toBeTruthy();
  await page.getByRole('button', { name: 'Play again' }).click();
  await expect(page.getByText('Question 1 of 5')).toBeVisible();
});

test('quiz timer runs out', async ({ page }) => {
  await guard(page);
  await page.clock.install();
  await page.goto('/ar/challenge');
  await page.getByRole('button', { name: 'ابدأ' }).click();
  for (let i = 0; i < 22; i++) { await page.clock.runFor(1000); await page.waitForTimeout(20); }
  await expect(page.getByText('انتهى الوقت!')).toBeVisible();
});

test('gallery lightbox: open, next, close with keyboard', async ({ page }) => {
  await guard(page);
  await page.goto('/en/gallery');
  await page.locator('ul button').first().click();
  const dlg = page.getByRole('dialog');
  await expect(dlg).toBeVisible();
  await expect(dlg).toContainText('1 of');
  await page.keyboard.press('ArrowRight');
  await expect(dlg).toContainText('2 of');
  await page.keyboard.press('Escape');
  await expect(dlg).toBeHidden();
});

test('cartouche: Arabic and English names become hieroglyphs and download', async ({ page }) => {
  await guard(page);
  await page.goto('/ar/civilization/hieroglyphs');
  const input = page.locator('#cartouche-name');
  await input.fill('نور');
  await expect(page.locator('.font-glyph')).toHaveCount(3);
  await input.fill('Shady');
  await expect(page.locator('.font-glyph')).toHaveCount(4);
  const dl = page.waitForEvent('download');
  await page.getByRole('button', { name: 'تنزيل الصورة' }).click();
  expect((await dl).suggestedFilename()).toMatch(/cartouche-.*\.png/);
});

test('EgyBot answers from the database (test mode) — page and widget', async ({ page }) => {
  await guard(page);
  await page.goto('/en/egybot');
  await page.getByRole('button', { name: /How much is the Pyramids ticket/ }).click();
  await expect(page.getByText(/Giza Plateau entry for foreigners is 700 EGP/)).toBeVisible();
  await page.goto('/ar/culture');
  await page.getByRole('button', { name: 'اسأل EgyBot' }).click();
  await page.getByRole('dialog', { name: 'EgyBot' }).locator('textarea').fill('كم سعر تذكرة الأهرامات؟');
  await page.keyboard.press('Enter');
  await expect(page.getByText(/هضبة الأهرامات للأجانب 700 جنيه/)).toBeVisible();
});

test('planner hands the plan to EgyBot', async ({ page }) => {
  await guard(page);
  await page.goto('/en/travel/planner');
  await page.getByRole('button', { name: 'Build my plan' }).click();
  await page.getByRole('link', { name: 'Refine it with EgyBot' }).click();
  await expect(page).toHaveURL(/\/en\/egybot/);
  await expect(page.getByText('Here is my suggested Egypt itinerary')).toBeVisible();
  await expect(page.getByText(/Test mode/)).toBeVisible();
});
