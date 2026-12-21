import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const worker = '**/dark-dream-6b4aspotify-api-luiz.aguiarpassaroni.workers.dev/**';

test.beforeEach(async ({ page }) => {
  await page.route(worker, (route) => route.fulfill({ json: { isPlaying: false } }));
});

test('hydrates without errors, loads local images and has no horizontal overflow', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('experiências');
  await expect(page.getByRole('heading', { name: 'FabTheQuiz.' })).toBeVisible();
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.evaluate(() => { document.querySelectorAll('img').forEach((image) => { image.loading = 'eager'; }); });
  await expect.poll(() => page.evaluate(() => [...document.images].filter((image) => !image.complete || !image.naturalWidth).map((image) => image.src))).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test('keeps the Swift badge clear of the portrait caption and loads all course logos', async ({ page }) => {
  await page.goto('/');
  const caption = await page.locator('.portrait-bottom').boundingBox();
  const badge = await page.locator('.floating-swift').boundingBox();
  expect(caption).not.toBeNull();
  expect(badge).not.toBeNull();
  expect(badge!.y - (caption!.y + caption!.height)).toBeGreaterThanOrEqual(12);
  const logos = page.locator('.certification-list .school-icon img');
  await expect(logos).toHaveCount(8);
  await logos.evaluateAll((images) => images.forEach((image) => { (image as HTMLImageElement).loading = 'eager'; }));
  await expect.poll(() => logos.evaluateAll((images) => images.every((image) => {
    const logo = image as HTMLImageElement;
    return logo.complete && logo.naturalWidth > 0;
  }))).toBe(true);
});

test('identifies the Globoplay team in both languages', async ({ page }) => {
  await page.goto('/');
  const experience = page.locator('.experience-card');
  await expect(experience.getByRole('heading', { name: 'Globo', exact: true })).toBeVisible();
  await expect(experience.locator('.job-title')).toHaveText('Estagiário de Desenvolvimento para Plataformas Apple');
  await expect(page.locator('.hero-work')).toContainText('Desenvolvendo para plataformas Apple na');
  await expect(experience.locator('.job-description')).toHaveText('Construindo experiências para o ecossistema Apple no time do Globoplay.');
  await page.getByRole('combobox', { name: 'Idioma' }).selectOption('en');
  await expect(experience.locator('.job-title')).toHaveText('Apple Platforms Development Intern');
  await expect(page.locator('.hero-work')).toContainText('Building for Apple platforms at');
  await expect(experience.locator('.job-description')).toHaveText('Building experiences for the Apple ecosystem as part of the Globoplay team.');
});

test('keeps the project preview readable and its badges outside the phone', async ({ page }) => {
  await page.goto('/');
  const projectLinks = page.locator('#projects').getByRole('link');
  await expect(projectLinks).toHaveCount(1);
  await expect(projectLinks).toHaveText('Ver projeto no GitHub');
  await expect(projectLinks).toHaveAttribute('href', 'https://github.com/luizpassaroni/FabTheQuiz');
  await page.locator('.project-art').scrollIntoViewIfNeeded();
  const phone = await page.locator('.quiz-preview').boundingBox();
  const badge = await page.locator('.project-float').boundingBox();
  expect(phone).not.toBeNull();
  expect(badge).not.toBeNull();
  expect(badge!.y - (phone!.y + phone!.height)).toBeGreaterThanOrEqual(16);
  expect(await page.locator('.quiz-preview').evaluate((element) => getComputedStyle(element).transform)).toBe('none');
  const label = page.locator('.quiz-label');
  await expect(label).toHaveCSS('background-color', 'rgb(237, 243, 255)');
  await expect(label).toHaveCSS('color', 'rgb(20, 40, 68)');
  expect(await label.evaluate((element) => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(14);
});

test('switches and remembers language and theme, and navigates to projects', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('combobox', { name: 'Idioma' }).selectOption('en');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('experiences');
  await page.getByRole('button', { name: 'Appearance' }).click();
  await page.getByRole('menuitem', { name: 'Dark', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await page.getByRole('button', { name: 'Appearance' }).click();
  await page.getByRole('menuitem', { name: 'System', exact: true }).click();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme');
});

test('keeps the portfolio professional and every social profile accessible on bio', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.contact-social a')).toHaveCount(3);
  await expect(page.getByRole('link', { name: 'Instagram', exact: true })).toHaveCount(0);
  const otherSocials = page.getByRole('link', { name: 'Outras redes', exact: true });
  await expect(otherSocials).toHaveAttribute('href', '/bio/');
  await otherSocials.click();
  await expect(page).toHaveURL(/\/bio\/$/);
  await expect(page).toHaveTitle('Luiz Passaroni — Links');
  const socials = page.locator('.bio-social-grid');
  const profiles = {
    GitHub: 'https://github.com/luizpassaroni',
    LinkedIn: 'https://linkedin.com/in/luizpassaroni',
    Instagram: 'https://www.instagram.com/luizpassaroni/',
    Threads: 'https://www.threads.net/@luizpassaroni',
    Bluesky: 'https://bsky.app/profile/luizpassaroni.com',
    TikTok: 'https://www.tiktok.com/@luizpassaroni',
    X: 'https://x.com/luizpassaroni',
    Facebook: 'https://www.facebook.com/luizpassaroni',
  };
  await expect(socials.getByRole('link')).toHaveCount(8);
  for (const [name, href] of Object.entries(profiles)) {
    const link = socials.getByRole('link', { name, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', href);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('shares language and theme between bio and portfolio without hydration errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/bio/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Luiz Passaroni.');
  await page.getByRole('combobox', { name: 'Idioma' }).selectOption('en');
  await page.getByRole('button', { name: 'Appearance' }).click();
  await page.getByRole('menuitem', { name: 'Dark', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page).toHaveTitle('Luiz Passaroni — Links');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.locator('.bio-portfolio').click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('experiences');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('link', { name: 'Other socials', exact: true }).click();
  await expect(page).toHaveTitle('Luiz Passaroni — Links');
  await expect(page.getByRole('heading', { name: 'Beyond the code' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('selects the correct glass backdrop for system and explicit themes on bio', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/bio/');
  const backdrop = page.locator('.ambient img');
  await expect.poll(() => backdrop.evaluate((image) => (image as HTMLImageElement).currentSrc)).toMatch(/wallpaper-dark\.svg$/);
  await page.getByRole('button', { name: 'Aparência' }).click();
  await page.getByRole('menuitem', { name: 'Claro', exact: true }).click();
  await expect.poll(() => backdrop.evaluate((image) => (image as HTMLImageElement).currentSrc)).toMatch(/\/wallpaper\.svg$/);
  await page.getByRole('button', { name: 'Aparência' }).click();
  await page.getByRole('menuitem', { name: 'Sistema', exact: true }).click();
  await expect.poll(() => backdrop.evaluate((image) => (image as HTMLImageElement).currentSrc)).toMatch(/wallpaper-dark\.svg$/);
});

test('shows playing music, synced lyrics and hides when playback stops', async ({ page }) => {
  let playing = true;
  // The live API only supplies HTTPS artwork.
  await page.route('https://images.example.test/cover.jpg', async (route) => {
    const response = await page.request.get('/perfil-352.jpg');
    await route.fulfill({ body: await response.body(), contentType: 'image/jpeg' });
  });
  await page.route(worker, (route) => route.fulfill({ json: playing ? {
    isPlaying: true, title: 'Test Song', artist: 'Test Artist',
    albumImageUrl: 'https://images.example.test/cover.jpg', songUrl: 'https://open.spotify.com/track/test',
    progressMs: 1500, durationMs: 120000, timestamp: Date.now(),
    syncedLyrics: '[00:00]First line\n[00:01]Current line\n[00:10]Next line',
  } : { isPlaying: false } }));
  await page.goto('/');
  await expect(page.getByText('Test Song', { exact: true })).toBeVisible();
  await expect(page.locator('.lyric-current')).toHaveText('Current line');
  playing = false;
  await expect(page.locator('.spotify-card')).toHaveCount(0, { timeout: 12000 });
});

test('preserves the bio page and domain assets', async ({ page, request }) => {
  for (const path of ['/bio/', '/CNAME', '/robots.txt', '/sitemap.xml', '/bimi/logo.svg']) {
    expect((await request.get(path)).status()).toBe(200);
  }
  await page.goto('/bio/');
  await expect(page).toHaveTitle(/Luiz Passaroni/);
});

test('serves pre-rendered content without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('experiências');
  await expect(page.getByRole('link', { name: 'Ver projeto no GitHub' })).toHaveAttribute('href', 'https://github.com/luizpassaroni/FabTheQuiz');
  await page.goto('/bio/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Luiz Passaroni.');
  await expect(page.getByRole('link', { name: 'Instagram', exact: true })).toHaveAttribute('href', 'https://www.instagram.com/luizpassaroni/');
  await expect(page.locator('.bio-social-grid a')).toHaveCount(8);
  await context.close();
});

for (const theme of ['light', 'dark'] as const) {
  test(`passes automated WCAG AA checks in ${theme} mode`, async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Run axe once per theme in Chromium.');
    await page.emulateMedia({ colorScheme: theme });
    await page.goto('/');
    await expect(page.getByRole('combobox', { name: 'Idioma' })).toBeVisible();
    const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(audit.violations).toEqual([]);
    await page.goto('/bio/');
    await expect(page.locator('.bio-avatar')).toBeVisible();
    const bioAudit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(bioAudit.violations).toEqual([]);
  });
}
