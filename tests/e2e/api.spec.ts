import { test, expect } from '@playwright/test';

test('chat API validates input and blocks cross-origin requests', async ({ request }) => {
  expect((await request.post('/api/chat', { data: { locale: 'en', messages: [] } })).status()).toBe(400);
  expect((await request.post('/api/chat', { data: { locale: 'xx', messages: [{ role: 'user', content: 'hi' }] } })).status()).toBe(400);
  expect((await request.post('/api/chat', { data: { locale: 'en', messages: [{ role: 'user', content: 'x'.repeat(1600) }] } })).status()).toBe(400);
  expect((await request.post('/api/chat', { headers: { origin: 'https://evil.example' }, data: { locale: 'en', messages: [{ role: 'user', content: 'hi' }] } })).status()).toBe(403);
  expect((await request.get('/api/chat')).status()).toBe(405);
});

test('chat API is rate limited per visitor', async ({ request }) => {
  const ip = `203.0.113.${Math.floor(Math.random() * 200) + 1}`;
  const statuses: number[] = [];
  for (let i = 0; i < 14; i++) {
    const r = await request.post('/api/chat', { headers: { 'x-forwarded-for': ip }, data: { locale: 'en', messages: [{ role: 'user', content: 'hello' }] } });
    statuses.push(r.status());
  }
  expect(statuses.slice(0, 12).every((s) => s === 200)).toBeTruthy();
  expect(statuses.at(-1)).toBe(429);
});
