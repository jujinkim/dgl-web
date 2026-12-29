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
    await expect(page.locator('.preview figcaption')).toContainText('Manual');
    await expect(page.locator('.pitch:visible')).toContainText(/SSH/);
    await expect(page.locator('.pitch:visible')).toContainText(/tmux/);
    await expect(page.locator('#features h2:visible')).toContainText(
      language === 'ko' ? 'tmux 래퍼' : 'tmux wrapper',
    );
    await expect(page.locator('#workflow')).toContainText(
      language === 'ko' ? '바이브에서 열기' : 'Open in Vibe',
    );
    await expect(page.locator('#workflow')).toContainText(
      language === 'ko'
        ? /tmux 세션.*작업 폴더.*터미널 작업은 tmux에 남습니다.*ADE 채팅에서 새로/s
        : /tmux session.*working directory.*Terminal work stays in tmux.*new request in ADE chat/s,
    );
    await expect(page.locator('#workflow .docs-link')).toHaveAttribute(
      'href',
      'https://github.com/jujinkim/dgl-client/blob/main/docs/VIBE.md',
    );
    await expect(page.locator('.benefits img')).toHaveCount(2);
    await expect(page.locator('.faq-list details')).toHaveCount(4);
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
    await expect(page).toHaveTitle(/DaGaLi Client.*AI/);
    for (const selector of [
      'meta[name="description"]',
      'meta[property="og:description"]',
      'meta[property="og:image:alt"]',
    ]) {
      await expect(page.locator(selector)).toHaveAttribute(
        'content',
        /DaGaLi Client.*Manual.*ADE \(Vibe\)/,
      );
    }
    expect(errors).toEqual([]);
  });

  test(`${language}: switch workflows and inspect both agent changes with the keyboard`, async ({
    page,
  }) => {
    await page.goto(path);
    const manual = page.getByRole('radio', { name: /Manual/ });
    const ade = page.getByRole('radio', { name: /ADE \(Vibe\)/ });
    await expect(manual).toBeChecked();
    await expect(page.locator('.agent-example')).toBeHidden();
    await manual.focus();
    await page.keyboard.press('ArrowRight');
    await expect(ade).toBeChecked();
    await expect(page.locator('.app-screenshot')).toBeHidden();
    await expect(page.locator('.agent-example')).toBeVisible();
    await expect(page.locator('.agent-example figcaption')).toContainText(
      language === 'ko' ? '오케스트레이션' : 'orchestration',
    );
    await expect(page.locator('.build-note:visible')).toContainText(
      language === 'ko' ? '개발 버전 전용' : 'dev builds only',
    );
    await expect(page.locator('.build-note a')).toHaveAttribute(
      'href',
      'https://github.com/jujinkim/dgl-client/blob/main/' +
        (language === 'ko'
          ? 'README.ko.md#빌드'
          : 'README.md#building-from-source'),
    );
    const benefits = page.locator('#features .mode:visible');
    await expect(benefits).toContainText('AI IDE');
    await expect(benefits).toContainText('Git');
    await expect(benefits).toContainText(
      language === 'ko' ? '독립적인 작업' : 'independent tasks',
    );
    await expect(page.locator('.changes .filename:visible')).toContainText(
      'search.ts',
    );
    await page.getByRole('radio', { name: /Codex/ }).focus();
    await page.keyboard.press('ArrowRight');
    await expect(
      page.getByRole('radio', { name: /Claude Code/ }),
    ).toBeChecked();
    await expect(page.locator('.changes .filename:visible')).toContainText(
      'search.test.ts',
    );
    await expect(page.locator('.changes .added:visible')).toHaveCount(2);
    await manual.check();
    await expect(page.locator('.app-screenshot')).toBeVisible();
    await expect(page.locator('.build-note')).toBeHidden();
    await expect(page).toHaveURL((url) => !url.searchParams.has('mode'));
  });

  test(`${language}: shared ADE links keep the selected mode and section in both locales`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    await page.getByRole('radio', { name: /ADE \(Vibe\)/ }).check();
    await expect(page).toHaveURL(
      (url) => url.searchParams.get('mode') === 'ade',
    );
    await page.locator('.section-nav [href="#features"]').click();
    const other = language === 'ko' ? '/' : '/ko/';
    const link = page.locator('[data-language-switch]');
    await expect(link).toHaveAttribute('href', other + '?mode=ade#features');
    await link.click();
    await expect(page.locator('#mode-ade')).toBeChecked();
    await expect(page.locator('#features .mode:visible h2')).toContainText(
      'ADE (Vibe)',
    );
    await expect(page.locator('#features')).toBeInViewport();
    await expect(link).toHaveAttribute('href', path + '?mode=ade#features');
  });

  test(`${language}: Back and Forward restore the mode at each section`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path + '?mode=ade#features');
    const other = language === 'ko' ? '/' : '/ko/';
    const link = page.locator('[data-language-switch]');
    await page.locator('.back-to-top').click();
    await page.locator('#mode-manual').check();
    await expect(link).toHaveAttribute('href', other + '#get-app');
    await page.goBack();
    await expect(page.locator('#mode-ade')).toBeChecked();
    await expect(link).toHaveAttribute('href', other + '?mode=ade#features');
    await page.goForward();
    await expect(page.locator('#mode-manual')).toBeChecked();
    await expect(link).toHaveAttribute('href', other + '#get-app');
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
    await page.locator('#mode-ade').check();
    await expect(page.locator('.ade-preview:visible a')).toHaveAttribute(
      'href',
      `/images/ade/${language}/android-chat.png`,
    );
    await expect(page.locator('.ade-preview button:visible')).toHaveCount(0);
    await expect(page.locator('.agent-example')).toBeVisible();
    await page.locator('input[value="test"]').check();
    await expect(page.locator('.test-diff')).toBeVisible();
    await page.locator('#mode-manual').check();
    await expect(page.locator('.preview')).toBeVisible();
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
      if (!mobile) {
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
      for (const mode of ['manual', 'ade']) {
        await page.locator('#mode-' + mode).check();
        await expect(page.locator('.download-actions')).toBeInViewport({
          ratio: 1,
        });
        if (mode === 'ade') {
          await expect(page.locator('.ade-preview:visible img')).toBeInViewport(
            {
              ratio: 1,
            },
          );
        }
        const text = await page.locator('main').innerText();
        expect(text.replace(/\s/g, '').length).toBeLessThanOrEqual(
          language === 'en' ? 968 : 543,
        );
      }
    }
  });

  test(`${language}: ADE loads the chosen device screenshot and links its full-size image`, async ({
    page,
  }) => {
    const requested: string[] = [];
    page.on('request', (request) => {
      const { pathname } = new URL(request.url());
      if (pathname.startsWith('/images/ade/')) requested.push(pathname);
    });
    for (const [width, device, screens] of [
      [360, 'android', ['chat', 'tasks', 'approval', 'diff', 'home']],
      [
        1440,
        'desktop',
        ['tasks', 'team', 'changes', 'chat', 'plan', 'roles', 'home'],
      ],
    ] as const) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      requested.length = 0;
      await page.locator('#mode-ade').check();
      const preview = page.locator('.ade-preview:visible');
      await expect(preview).toHaveAttribute('data-device', device);
      const image = preview.locator('img');
      const next = preview.locator('[data-step="1"]');
      for (const [index, screen] of screens.entries()) {
        if (index) await next.click();
        const src = `/images/ade/${language}/${device}-${screen}.png`;
        await expect(preview.locator('a')).toHaveAttribute('href', src);
        await expect(image).toHaveAttribute('src', src);
        await image.evaluate((img: HTMLImageElement) => img.decode());
        await expect(image).toHaveAccessibleName(
          await preview.locator('strong').innerText(),
        );
        await expect(preview.locator('small')).toHaveText(
          `${index + 1} / ${screens.length}`,
        );
        if (!index) expect(requested).toEqual([src]);
      }
      await next.press('ArrowRight');
      await expect(preview.locator('small')).toHaveText(
        `1 / ${screens.length}`,
      );
      await preview.locator('[data-step="-1"]').click();
      await expect(preview.locator('small')).toHaveText(
        `${screens.length} / ${screens.length}`,
      );
      await page.locator('#mode-manual').check();
      await expect(preview).toHaveCount(0);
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
    await page.locator('#mode-ade').check();
    await page.locator('input[value="test"]').check();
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
      for (const mode of ['manual', 'ade']) {
        await page.locator('#mode-' + mode).check();
        const result = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(result.violations, mode).toEqual([]);
      }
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
      for (const mode of ['manual', 'ade']) {
        await page.locator('#mode-' + mode).check();
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
        const outside = await page
          .locator(
            'a, button, summary, h1, h2, .benefits li, .app-screenshot, .hero label',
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
      }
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
    for (const mode of ['manual', 'ade']) {
      await page.locator('#mode-' + mode).check();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(768);
      const clipped = await page
        .locator('h1,h2,h3,p,summary,button,.brand,.choice,.task,.changes')
        .evaluateAll((els) =>
          els
            .filter((el) => el.scrollWidth > el.clientWidth + 2)
            .map((el) => el.outerHTML.slice(0, 100)),
        );
      expect(clipped).toEqual([]);
    }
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
