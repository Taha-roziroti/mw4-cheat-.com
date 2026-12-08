import { expect, test } from '@playwright/test';

const routes = [
  { name: 'home', path: '/' },
  { name: 'product', path: '/mw4-cheats/' },
  { name: 'blog-hub', path: '/blog/' },
  { name: 'article', path: '/blog/mw4-cheat-features/' },
  { name: 'checkout-hub', path: '/go/' },
  { name: 'faq', path: '/faq/' },
];

function collectConsoleErrors(page: import('@playwright/test').Page) {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));
  return errors;
}

test.describe('motion — no console errors', () => {
  for (const route of routes) {
    test(route.name, async ({ page }) => {
      const errors = collectConsoleErrors(page);
      await page.goto(route.path, { waitUntil: 'networkidle' });
      expect(errors, `console errors on ${route.path}`).toEqual([]);
    });
  }
});

test.describe('motion — JS disabled visibility', () => {
  for (const route of routes.slice(0, 4)) {
    test(route.name, async ({ browser }) => {
      const context = await browser.newContext({ javaScriptEnabled: false });
      const page = await context.newPage();
      await page.goto(route.path);
      const main = page.locator('#main-content');
      await expect(main).toBeVisible();
      const text = await main.innerText();
      expect(text.trim().length).toBeGreaterThan(40);
      const h1 = page.locator('h1');
      await expect(h1.first()).toBeVisible();
      await context.close();
    });
  }
});

test.describe('motion — prefers-reduced-motion', () => {
  test('no Lenis instance', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });
    const lenis = await page.evaluate(() => (window as Window & { __lenis?: unknown }).__lenis);
    expect(lenis).toBeFalsy();
  });

  test('main content visible without animation state', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/mw4-cheats/', { waitUntil: 'networkidle' });
    const h2 = page.locator('[data-content-body] h2').first();
    if ((await h2.count()) > 0) {
      await expect(h2).toBeVisible();
      const opacity = await h2.evaluate((el) => getComputedStyle(el).opacity);
      expect(Number(opacity)).toBeGreaterThan(0.9);
    }
  });
});

test.describe('motion — hero and H1 untouched', () => {
  test('home h1 opacity stays 1 after load', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    const h1 = page.locator('h1').first();
    const opacity = await h1.evaluate((el) => getComputedStyle(el).opacity);
    expect(Number(opacity)).toBeGreaterThan(0.9);
  });
});

test.describe('motion — keyboard and anchors', () => {
  test('skip link focuses main', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.locator('[data-skip-to-main]');
    await expect(skip).toBeFocused();
    await skip.press('Enter');
    await expect(page.locator('#main-content')).toBeFocused();
  });
});

test.describe('motion — scroll reveal runs once', () => {
  test('below-fold heading animates in', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const heading = page.locator('#package-overview h2').first();
    await heading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    const opacity = await heading.evaluate((el) => getComputedStyle(el).opacity);
    expect(Number(opacity)).toBeGreaterThan(0.9);
  });
});

test.describe('motion — layout', () => {
  test('no horizontal overflow on home', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => {
      const doc = document.documentElement;
      return doc.scrollWidth > doc.clientWidth + 1;
    });
    expect(overflow).toBe(false);
  });
});