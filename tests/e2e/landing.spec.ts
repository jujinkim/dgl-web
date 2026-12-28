import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const [language, path] of [
  ['en', '/'],
  ['ko', '/ko/'],
] as const) {
  test(`${language}: content, sources, metadata and header destinations`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page.locator('h1')).toContainText('DaGaLi Client');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('.name-expansion')).toHaveText('dDal gGak Life');
    const manual = language === 'ko' ? '수동 모드' : 'Manual mode';
    const vibe = language === 'ko' ? '바이브 모드' : 'Vibe mode';
    await expect(page.locator('.preview figcaption')).toContainText(manual);
    const modes = page.locator('#features .mode');
    await expect(modes.locator('h3')).toContainText([manual, vibe]);
    await expect(modes.first()).toContainText(/SSH.*tmux/s);
    await expect(modes.last()).toContainText(/AI IDE/);
    await expect(modes.last()).toContainText(/Git/);
    await expect(modes.last()).toContainText(
      language === 'ko' ? '오케스트레이션' : 'orchestration',
    );
    await expect(modes.last().locator('.mode-status')).toHaveText(
      language === 'ko' ? '개발 버전' : 'Development build',
    );
    await expect(page.locator('#workflow')).toContainText(
      language === 'ko' ? '바이브에서 열기' : 'Open in Vibe',
    );
    await expect(page.locator('#workflow .docs-link')).toHaveAttribute(
      'href',
      'https://github.com/jujinkim/dgl-client/blob/main/docs/VIBE.md',
    );
    await expect(page.locator('.feature-grid li')).toHaveCount(5);
    await expect(page.locator('.feature-grid img')).toHaveCount(2);
    await expect(page.locator('.faq-list details')).toHaveCount(3);
    const links = await page
      .locator('.header-resources a')
      .evaluateAll((els) => els.map((el) => el.getAttribute('href')));
    expect(links.filter((href) => !href?.endsWith('/stargazers'))).toEqual([
      'https://github.com/jujinkim/dgl-client',
      'https://cozelsil.com',
    ]);
    if (links.length === 3)
      expect(links[1]).toBe(
        'https://github.com/jujinkim/dgl-client/stargazers',
      );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://ddal.ggak.life${path}`,
    );
    await expect(page.locator('link[hreflang]')).toHaveCount(3);
    const image = await page
      .locator('meta[property="og:image"]')
      .getAttribute('content');
    expect(image).toBe('https://ddal.ggak.life/social-card.png');
    expect((await page.request.get('/social-card.png')).status()).toBe(200);
    await expect(page).toHaveTitle(/DaGaLi Client.*SSH.*AI IDE/);
    for (const selector of [
      'meta[name="description"]',
      'meta[property="og:description"]',
      'meta[property="og:image:alt"]',
    ]) {
      await expect(page.locator(selector)).toHaveAttribute(
        'content',
        new RegExp(`DaGaLi Client.*${manual}.*${vibe}`),
      );
    }
    expect(errors).toEqual([]);
  });

  test(`${language}: Google Play and desktop link to downloads, App Store stays disabled`, async ({
    page,
  }) => {
    await page.goto(`${path}#get-app`);
    const buttons = page.locator('[data-download]:disabled');
    await expect(buttons).toHaveCount(1);
    await expect(buttons).toHaveAttribute('data-download', 'apple');
    const releases = 'https://github.com/jujinkim/dgl-client/releases/latest';
    const desktop = page.locator('#get-app').getByRole('link', {
      name: language === 'ko' ? /데스크톱 다운로드/ : /Desktop download/,
    });
    await expect(desktop).toHaveAttribute('href', releases);
    await expect(desktop).toHaveAccessibleName(/macOS, Linux, Windows/);
    await expect(desktop.locator('svg')).toHaveCount(3);
    await expect(
      page.getByRole('link', { name: 'Google Play' }),
    ).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?id=kim.jujin.dglc',
    );
    await page.locator('.faq-list summary').last().click();
    const faq = page.locator('#download-notice');
    const google = faq.getByRole('link', { name: /Google Play/ });
    await expect(google).toHaveAttribute(
      'href',
      (await page
        .locator('[data-download="google"]')
        .getAttribute('href')) as string,
    );
    await expect(
      faq.getByRole('link', { name: /macOS, Linux, Windows/ }),
    ).toHaveAttribute('href', releases);
    await google.focus();
    const before = page.url();
    const external: string[] = [];
    page.on('request', (request) => {
      if (!request.url().startsWith('http://127.0.0.1:4178'))
        external.push(request.url());
    });
    for (const button of await buttons.all()) {
      await expect(button).toBeDisabled();
      expect(
        await button.evaluate((el) => Number(getComputedStyle(el).opacity)),
      ).toBeLessThan(0.7);
      await button.click({ force: true });
      await button.evaluate((el: HTMLButtonElement) => {
        el.click();
        el.focus();
      });
      await expect(button).not.toBeFocused();
      await page.keyboard.press('Enter');
      await page.keyboard.press('Space');
      expect(page.url()).toBe(before);
    }
    expect(external).toEqual([]);
    await page.locator('[data-download="google"]').focus();
    for (let i = 0; i < 20; i++) {
      await page.keyboard.press('Tab');
      expect(
        await page.evaluate(() =>
          document.activeElement?.matches('[data-download]:disabled'),
        ),
      ).toBe(false);
    }
  });

  test(`${language}: language switch preserves direct section and manual reading position`, async ({
    page,
  }) => {
    const target = language === 'en' ? '/ko/' : '/';
    await page.goto(`${path}#features`);
    const languageLink = page.locator('[data-language-switch]');
    await expect(languageLink).toHaveAttribute('href', `${target}#features`);
    await languageLink.click();
    await expect(page).toHaveURL(
      new RegExp(`${target.replaceAll('/', '\\/')}#features$`),
    );
    await expect(page.locator('#features')).toBeInViewport();
    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = 'auto';
      document.querySelector('#get-app')!.scrollIntoView();
    });
    await expect(page.locator('[data-language-switch]')).toHaveAttribute(
      'href',
      `${path}#get-app`,
    );
    await page.locator('[data-language-switch]').click();
    await expect(page).toHaveURL(
      new RegExp(`${path.replaceAll('/', '\\/')}#get-app$`),
    );
  });

  test(`${language}: merged intro and short guide keep their deep links`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const other = language === 'en' ? '/ko/' : '/';
    for (const hash of ['#intro', '#workflow']) {
      await page.goto(path);
      await page.evaluate((id) => {
        location.hash = id;
      }, hash);
      await expect(page.locator(hash)).toBeInViewport();
      await expect(page.locator('[data-language-switch]')).toHaveAttribute(
        'href',
        other + hash,
      );
      await page.locator('[data-language-switch]').click();
      await expect(page).toHaveURL(
        (url) => url.pathname === other && url.hash === hash,
      );
    }
  });

  test(`${language}: keyboard skip link, visible focus and native FAQ`, async ({
    page,
  }) => {
    await page.goto(path);
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    expect(
      await page
        .locator('.skip-link')
        .evaluate((el) => getComputedStyle(el).outlineStyle),
    ).toBe('solid');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
    const first = page.locator('summary').first();
    await first.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('details').first()).toHaveAttribute('open', '');
    await page.keyboard.press('Space');
    await expect(page.locator('details').first()).not.toHaveAttribute('open');
  });

  test(`${language}: bottom FAQ and short-screen keyboard language switch`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 844, height: 390 });
    await page.goto(`${path}#faq`);
    const other = language === 'en' ? '/ko/' : '/';
    const switchLink = page.locator('[data-language-switch]');
    await expect(switchLink).toHaveAttribute('href', `${other}#faq`);
    await switchLink.focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(
      new RegExp(`${other.replaceAll('/', '\\/')}#faq$`),
    );
    await expect(page.locator('[data-language-switch]')).toHaveAttribute(
      'href',
      `${path}#faq`,
    );
    const first = page.locator('summary').first();
    await first.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('details').first()).toHaveAttribute('open', '');
    const headerBottom = await page
      .locator('.site-header')
      .evaluate((el) => el.getBoundingClientRect().bottom);
    expect(
      await first.evaluate((el) => el.getBoundingClientRect().top),
    ).toBeGreaterThanOrEqual(headerBottom);
  });

  test(`${language}: no JavaScript retains core content, links, FAQ and disabled state`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 360, height: 800 },
    });
    const page = await context.newPage();
    await page.goto(path);
    await expect(page.locator('h1')).toContainText('DaGaLi Client');
    await page.locator('.section-nav a[href="#get-app"]').click();
    await expect(page).toHaveURL(/#get-app$/);
    for (const button of await page.locator('[data-download]:disabled').all())
      await expect(button).toBeDisabled();
    await page.locator('summary').first().click();
    await expect(page.locator('details').first()).toHaveAttribute('open', '');
    await page.locator('[data-language-switch]').click();
    await expect(page.locator('html')).toHaveAttribute(
      'lang',
      language === 'en' ? 'ko' : 'en',
    );
    await context.close();
  });

  test(`${language}: responsive hero image, download link and copy budget`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const [width, height] of [
      [360, 800],
      [1440, 900],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      const img = page.locator('.app-screenshot');
      const mobile = width === 360;
      await expect(page.locator('[data-download="google"]')).toBeInViewport({
        ratio: 1,
      });
      await expect(page.locator('[data-download="desktop"]')).toBeInViewport({
        ratio: 1,
      });
      await expect(img).toBeInViewport({ ratio: 1 });
      await expect(img).toHaveAccessibleName(mobile ? /Android/ : /Codex/);
      const source = await img.evaluate(async (el: HTMLImageElement) => {
        await el.decode();
        return new URL(el.currentSrc).pathname;
      });
      expect(source).toBe(
        mobile
          ? '/images/dagali-android.webp'
          : '/images/dagali-client-desktop.png',
      );
      if (mobile) {
        const text = await page.locator('main').innerText();
        expect(text.replace(/\s/g, '').length).toBeLessThanOrEqual(
          language === 'en' ? 968 : 543,
        );
      } else {
        expect((await img.boundingBox())!.width).toBeGreaterThan(700);
      }
      expect(
        await img.evaluate((el) => getComputedStyle(el).animationName),
      ).toBe('none');
      expect(
        await page
          .locator('html')
          .evaluate((el) => getComputedStyle(el).scrollBehavior),
      ).toBe('auto');
    }
  });

  test(`${language}: no third-party browser requests or storage`, async ({
    page,
  }) => {
    const external: string[] = [];
    page.on('request', (request) => {
      if (new URL(request.url()).origin !== 'http://127.0.0.1:4178')
        external.push(request.url());
    });
    await page.goto(path);
    await page.locator('summary').first().click();
    expect(external).toEqual([]);
    expect(
      await page.evaluate(() => ({
        local: localStorage.length,
        session: sessionStorage.length,
        cookies: document.cookie,
      })),
    ).toEqual({ local: 0, session: 0, cookies: '' });
  });

  for (const width of [360, 768, 1440])
    test(`${language}: axe WCAG 2.2 AA at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      await page
        .locator('details')
        .evaluateAll((els) => els.forEach((el) => el.setAttribute('open', '')));
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(result.violations).toEqual([]);
    });

  for (const [width, height] of [
    [320, 740],
    [360, 800],
    [768, 1024],
    [1440, 900],
    [844, 390],
  ])
    test(`${language}: reflow ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      await page
        .locator('details')
        .evaluateAll((els) => els.forEach((el) => el.setAttribute('open', '')));
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      const outside = await page
        .locator(
          'a, button, summary, h1, h2, .feature-grid li, .app-screenshot',
        )
        .evaluateAll((els) =>
          els
            .filter((el) => {
              const box = el.getBoundingClientRect();
              return (
                box.width &&
                !el.classList.contains('skip-link') &&
                (box.left < -1 || box.right > innerWidth + 1)
              );
            })
            .map((el) => el.outerHTML.slice(0, 120)),
        );
      expect(outside).toEqual([]);
      await page.locator('footer').scrollIntoViewIfNeeded();
      await expect(page.locator('.back-to-top')).toBeInViewport();
    });

  test(`${language}: 200% enlarged text stays readable without clipping`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 768, height: 600 });
    await page.goto(path);
    await page.evaluate(() => {
      const elements = [...document.querySelectorAll<HTMLElement>('body *')];
      const sizes = elements.map((el) =>
        parseFloat(getComputedStyle(el).fontSize),
      );
      elements.forEach((el, i) => {
        el.style.fontSize = `${sizes[i] * 2}px`;
      });
    });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(768);
    const clipped = await page
      .locator('h1,h2,h3,p,summary,button,.brand')
      .evaluateAll((els) =>
        els
          .filter((el) => el.scrollWidth > el.clientWidth + 2)
          .map((el) => el.outerHTML.slice(0, 100)),
      );
    expect(clipped).toEqual([]);
  });
}

test('sitemap, robots and unknown routes', async ({ page, request }) => {
  const xml = await request.get('/sitemap.xml');
  expect(xml.status()).toBe(200);
  expect(await xml.text()).toContain('<loc>https://ddal.ggak.life/ko/</loc>');
  expect(await (await request.get('/robots.txt')).text()).toContain(
    'Sitemap: https://ddal.ggak.life/sitemap.xml',
  );
  const response = await page.goto('/missing-route/');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toContainText('Nothing at this address.');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex',
  );
  await expect(page.locator('a[href="/ko/"]')).toBeVisible();
});
