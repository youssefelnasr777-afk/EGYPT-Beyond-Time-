import { test, expect } from '@playwright/test';
import { guard } from './helpers';

const EMAIL = process.env.E2E_ADMIN_EMAIL || 'admin@egypt.local';
const PASS = process.env.E2E_ADMIN_PASSWORD || 'Admin-2026-Local!';

test.describe.configure({ mode: 'serial' });

async function login(page: import('@playwright/test').Page) {
  await page.goto('/admin/login');
  await page.fill('#email', EMAIL);
  await page.fill('#password', PASS);
  await page.getByRole('button', { name: /Sign in/ }).click();
  await expect(page).toHaveURL(/\/admin$/);
}

test('admin area requires login', async ({ page }) => {
  await page.goto('/admin/prices');
  await expect(page).toHaveURL(/\/admin\/login$/);
  await page.fill('#email', EMAIL);
  await page.fill('#password', 'wrong-password-123');
  await page.getByRole('button', { name: /Sign in/ }).click();
  await expect(page.locator('form [role=alert]')).toContainText('Invalid');
});

test('admin edits a ticket price and the public site updates (with audit log)', async ({ page }) => {
  await guard(page);
  await login(page);

  await page.goto('/admin/prices?q=qaitbay');
  await page.locator('tbody tr').filter({ has: page.locator('td:nth-child(2)', { hasText: /^foreign$/ }) }).first().getByRole('link', { name: /تعديل/ }).click();
  await expect(page.locator('#f-audience')).toHaveValue('foreign');
  await page.fill('#f-amount', '210');
  await page.getByRole('button', { name: /Save/ }).click();
  await expect(page.getByRole('status')).toContainText('Saved');

  await page.goto('/en/travel/places/qaitbay');
  await expect(page.locator('aside')).toContainText('210 EGP');
  // Regression: revalidation after an admin edit must not break other pages
  for (const p of ['/en', '/ar/timeline', '/en/travel/tickets', '/ar/egybot']) {
    expect((await page.request.get(p)).status(), p).toBe(200);
  }

  await page.goto('/admin/audit');
  await expect(page.locator('tbody tr').first()).toContainText('prices');

  // restore
  await page.goto('/admin/prices?q=qaitbay');
  await page.locator('tbody tr', { hasText: '210' }).getByRole('link', { name: /تعديل/ }).click();
  await page.fill('#f-amount', '200');
  await page.getByRole('button', { name: /Save/ }).click();
  await expect(page.getByRole('status')).toContainText('Saved');
});

test('admin creates, validates and deletes a quiz question', async ({ page }) => {
  await guard(page);
  await login(page);
  await page.goto('/admin/quiz/new');
  await page.fill('#f-questionAr', 'سؤال اختبار؟');
  await page.fill('#f-questionEn', 'Test question?');
  await page.fill('#f-options', 'أ | A\nب | B');
  await page.fill('#f-correctIndex', '5');
  await page.getByRole('button', { name: /Create/ }).click();
  await expect(page.locator('form [role=alert]')).toContainText('خارج نطاق');
  await page.fill('#f-correctIndex', '2');
  await page.getByRole('button', { name: /Create/ }).click();
  await expect(page).toHaveURL(/\/admin\/quiz\/\d+\?saved=1/);
  page.once('dialog', (d) => d.accept());
  await page.getByRole('button', { name: /Delete/ }).click();
  await expect(page).toHaveURL(/\/admin\/quiz\?deleted=1/);
});

test('admin settings validate JSON and logout works', async ({ page }) => {
  await login(page);
  await page.goto('/admin/settings');
  const costs = page.locator('textarea[name="costs"]');
  const original = await costs.inputValue();
  await costs.fill('{ not json');
  await page.getByRole('button', { name: /Save/ }).click();
  await expect(page.locator('form [role=alert]')).toBeVisible();
  await costs.fill(original);
  await page.getByRole('button', { name: /Save/ }).click();
  await expect(page.getByRole('status')).toContainText('Saved');
  await page.getByRole('button', { name: 'تسجيل الخروج' }).first().click();
  await expect(page).toHaveURL(/\/admin\/login$/);
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/admin\/login$/);
});
