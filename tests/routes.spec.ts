import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

// Every sitemap route at phone width: loads, one h1, no sideways scroll, no script errors, every image has alt text.
const routes = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
test.use({ viewport: { width: 360, height: 740 } });

for (const path of routes) {
  test(`mobile sanity ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.addInitScript(() => localStorage.setItem('vm.zen', '1'));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    for (let i = 0; i < 20; i++) { await page.mouse.wheel(0, 1800); await page.waitForTimeout(40); }
    const r = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      window.scrollTo(200, window.scrollY);
      const clipped = (e: Element) => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) if (getComputedStyle(a).overflowX !== 'visible') return true; return false; };
      const wide = [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > w + 0.5 && !clipped(e)).slice(0, 6)
        .map((e) => `${e.tagName}.${e.getAttribute('class')} in .${e.parentElement?.className} right=${Math.round(e.getBoundingClientRect().right)} "${e.textContent?.slice(0, 30)}"`);
      return {
        scrolls: window.scrollX,
        wide: `sideways scroll; scrollWidth ${document.documentElement.scrollWidth}; ${wide.join(' | ')}`,
        noAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).map((i) => i.src),
        dupIds: [...document.querySelectorAll('[id]')].map((e) => e.id).filter((id, i, a) => a.indexOf(id) !== i),
        unnamed: [...document.querySelectorAll('a[href],button,input,select,textarea')].filter((e) => !(e.textContent?.trim() || e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.getAttribute('title') || (e as HTMLInputElement).labels?.length || e.querySelector('img[alt]:not([alt=""])') || e.closest('[aria-hidden="true"]'))).map((e) => e.outerHTML.slice(0, 90)),
        w,
      };
    });
    expect.soft(r.scrolls, r.wide).toBe(0);
    expect.soft(r.noAlt).toEqual([]);
    expect.soft(r.dupIds).toEqual([]);
    expect.soft(r.unnamed).toEqual([]);
    expect.soft(errors).toEqual([]);
  });
}

test('evidence ledger exposes a valid table: every row child is a cell or header', async ({ page }) => {
  await page.goto('/evidence/');
  await expect(page.getByRole('row').nth(1).getByRole('cell')).toHaveCount(5);
  await expect(page.getByRole('columnheader', { includeHidden: true })).toHaveCount(5);
});

test('switching to Zen mid-dive clears the 3D scroll styles from the hero (BUG-004)', async ({ page }) => {
  await page.goto('/?lite');
  await page.waitForFunction(() => document.documentElement.classList.contains('js'));
  const intro = page.locator('.dive-intro');
  // scroll into the dive until the animation loop has written to the hero
  await expect.poll(async () => { await page.mouse.wheel(0, 300); return intro.evaluate((e: HTMLElement) => e.style.transform); }).toContain('scale');
  await page.keyboard.press('z');
  await expect(page.locator('html')).toHaveClass(/zen/);
  await expect.poll(() => intro.evaluate((e: HTMLElement) => e.style.transform + e.style.opacity + e.style.visibility + e.style.filter)).toBe('');
});

test('run-it-yourself block has a working copy button', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/work/vybes-lynk/');
  const btn = page.getByRole('button', { name: /^Copy commands/ });
  await btn.scrollIntoViewIfNeeded();
  await btn.click();
  await expect(page.getByRole('status').filter({ hasText: 'Copied' })).toBeAttached();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('npm');
});

test('copy button falls back to selecting the text when the clipboard is blocked', async ({ page }) => {
  await page.addInitScript(() => { Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('blocked')) } }); });
  await page.goto('/work/vybes-lynk/');
  const btn = page.getByRole('button', { name: /^Copy commands/ });
  await btn.scrollIntoViewIfNeeded(); await btn.click();
  await expect(page.getByRole('status').filter({ hasText: 'Copy blocked' })).toBeAttached();
  expect(await page.evaluate(() => window.getSelection()?.toString() ?? '')).toContain('npm');
});

test('only sharp certificate images are featured', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/certificates/');
  const feats = page.locator('.cg-card.feat img');
  expect(await feats.count()).toBeGreaterThan(0);
  for (const i of await feats.all()) expect(await i.getAttribute('width')).toBeTruthy();
  expect(await page.evaluate(() => [...document.querySelectorAll('.cg-card.feat img')].every((i) => Number(i.getAttribute('width')) >= 700))).toBe(true);
});

test('marquee pause button stops and resumes the strip', async ({ page }) => {
  await page.goto('/');
  const btn = page.getByRole('button', { name: 'Pause technology strip' });
  await btn.scrollIntoViewIfNeeded(); await btn.click();
  await expect(btn).toHaveAttribute('aria-pressed', 'true');
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('.ticker.rev .ticker-track')!).animationPlayState)).toBe('paused');
  await btn.click();
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('.ticker.rev .ticker-track')!).animationPlayState)).toBe('running');
});
