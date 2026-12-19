import { test, expect } from '@playwright/test';
import { guard } from './helpers';

test('first visit shows the language chooser, then remembers the choice', async ({ page }) => {
  await guard(page);
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'العربية' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'English' })).toBeVisible();
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  // Next visit to "/" goes straight to the remembered language
  await page.goto('/');
  await expect(page).toHaveURL(/\/en$/);
});

test('language switch keeps the current page', async ({ page }) => {
  await guard(page);
  await page.goto('/ar/travel/tickets');
  await page.getByRole('link', { name: /Switch to English/ }).click();
  await expect(page).toHaveURL(/\/en\/travel\/tickets$/);
  await page.getByRole('link', { name: /التبديل إلى العربية/ }).click();
  await expect(page).toHaveURL(/\/ar\/travel\/tickets$/);
  await page.goto('/');
  await expect(page).toHaveURL(/\/ar$/);
});

test('mobile menu opens, navigates and closes', async ({ page }) => {
  await guard(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en');
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.locator('#mobile-nav').getByRole('link', { name: 'Timeline' }).click();
  await expect(page).toHaveURL(/\/en\/timeline$/);
  await expect(page.locator('#mobile-nav')).toBeHidden();
});
