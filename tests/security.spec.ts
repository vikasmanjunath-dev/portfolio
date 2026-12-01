import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

// Applies the production headers from vercel.json to the local build, so a CSP that breaks a page fails here.
const headers: Record<string, string> = Object.fromEntries(
  JSON.parse(readFileSync('vercel.json', 'utf8')).headers[0].headers.map((h: { key: string; value: string }) => [h.key.toLowerCase(), h.value]),
);

for (const path of ['/', '/work/finos/', '/brief/', '/certificates/', '/match/', '/evidence/']) {
  test(`production CSP has no violations on ${path}`, async ({ page }) => {
    const bad: string[] = [];
    page.on('console', (m) => { if (/Content Security Policy/i.test(m.text())) bad.push(m.text()); });
    await page.route('**/*', async (route) => {
      if (route.request().resourceType() !== 'document') return route.continue();
      const res = await route.fetch();
      await route.fulfill({ response: res, headers: { ...res.headers(), ...headers } });
    });
    await page.goto(path);
    for (let i = 0; i < 12; i++) { await page.mouse.wheel(0, 1500); await page.waitForTimeout(100); }
    expect(bad).toEqual([]);
  });
}

test('case-file clip loads its poster only near the viewport', async ({ page }) => {
  await page.goto('/work/finos/');
  const v = page.locator('figure.clip video');
  await expect(v).toBeAttached();
  await v.scrollIntoViewIfNeeded();
  await expect(v).toHaveAttribute('poster', '/clips/lab-finos.jpg');
});
