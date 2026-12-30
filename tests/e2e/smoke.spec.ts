import { test, expect } from '@playwright/test';

test('homepage loads', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Reuben Ingber/);
});

test('articles index lists at least one post', async ({ page }) => {
  await page.goto('/articles/');
  const links = page.locator('a[href^="/articles/"]');
  await expect(links.first()).toBeVisible();
  expect(await links.count()).toBeGreaterThan(0);
});

test('articles index links to every series pillar page', async ({ page }) => {
  await page.goto('/articles/');
  for (const slug of ['building-with-ai', 'parenting', 'adhd-and-motivation']) {
    await expect(page.locator(`section[aria-labelledby="topics-heading"] a[href="/${slug}/"]`)).toBeVisible();
  }
});

test('an individual article page renders', async ({ page, request }) => {
  const res = await request.get('/rss.xml');
  const xml = await res.text();
  const match = xml.match(/<link>(https:\/\/reubeningber\.com\/articles\/[^<]+\/)<\/link>/);
  expect(match).not.toBeNull();

  await page.goto(match![1]);
  await expect(page.locator('h1')).toBeVisible();
});

test('field notes index loads', async ({ page }) => {
  await page.goto('/field-notes/');
  await expect(page.locator('body')).toBeVisible();
});

test('a field note detail page renders', async ({ page }) => {
  await page.goto('/field-notes/');
  const hrefs = await page.locator('a[href^="/field-notes/"]').evaluateAll((links) =>
    links.map((l) => l.getAttribute('href'))
  );
  const detailHref = hrefs.find((h) => h && /^\/field-notes\/[^/]+\/$/.test(h));
  expect(detailHref).toBeTruthy();

  await page.goto(detailHref!);
  await expect(page.locator('article')).toBeVisible();
});

test('rss.xml is valid XML with at least one item', async ({ request }) => {
  const res = await request.get('/rss.xml');
  expect(res.ok()).toBeTruthy();
  const xml = await res.text();
  expect(xml).toContain('<?xml');
  expect(xml).toContain('<item>');
});

test('sitemap.xml is valid XML with expected static routes', async ({ request }) => {
  const res = await request.get('/sitemap.xml');
  expect(res.ok()).toBeTruthy();
  const xml = await res.text();
  expect(xml).toContain('<urlset');
  expect(xml).toContain('<loc>https://reubeningber.com/articles/</loc>');
  expect(xml).toContain('<loc>https://reubeningber.com/field-notes/</loc>');
});

test('the open-to-work banner links to the resume, email and LinkedIn, and expands', async ({ page }) => {
  await page.goto('/');
  const banner = page.getByRole('navigation', { name: 'Open to work' });
  await expect(banner.locator('a[href="/resume/"]')).toBeVisible();
  await expect(banner.locator('a[href="mailto:hello@reubeningber.com"]')).toBeVisible();
  await expect(banner.locator('a[href="https://linkedin.com/in/reubeningber"]')).toBeVisible();

  const toggle = banner.getByRole('button', { name: /open to work/i });
  const panel = page.locator('#open-to-work-panel');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(panel).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(panel).toBeVisible();
  await expect(panel).toContainText('Forward Deployed Engineer');
});

test('the work and resume pages render', async ({ page }) => {
  await page.goto('/work/');
  await expect(page.locator('#selected-work')).toBeVisible();
  await page.goto('/resume/');
  await expect(page.locator('h1')).toBeVisible();
});

test('the homepage leads with the statement, work and resume', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('I lead engineering teams', { exact: false }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: 'See my work' })).toHaveAttribute('href', '/work/');
  await expect(page.getByRole('link', { name: 'Download resume' })).toHaveAttribute('href', '/reuben-ingber-resume.pdf');
  await expect(page.locator('section[aria-labelledby="selected-work-heading"] li')).toHaveCount(3);
  await expect(page.locator('footer a[href="/work/"]')).toBeVisible();
});

test('the resume PDF is served', async ({ request }) => {
  const res = await request.get('/reuben-ingber-resume.pdf');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('pdf');
});
