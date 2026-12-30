import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 375, height: 812 } });

test('the mobile nav drawer opens, closes on Escape, and returns focus', async ({ page }) => {
  await page.goto('/');

  const toggle = page.locator('#menu-toggle');
  const drawer = page.locator('#mobile-drawer');

  await expect(toggle).toBeVisible();
  await expect(drawer).toHaveClass(/-translate-x-full/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  // Closed drawer is off-screen, so it must be out of the tab order / a11y tree
  await expect(drawer).toHaveJSProperty('inert', true);

  await toggle.click();
  await expect(drawer).not.toHaveClass(/-translate-x-full/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(drawer).toHaveJSProperty('inert', false);
  await expect(page.locator('#menu-close')).toBeFocused();
  await expect(drawer.getByRole('navigation', { name: 'Mobile' }).locator('a[href="/articles/"]')).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(drawer).toHaveClass(/-translate-x-full/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
  await expect(drawer).toHaveJSProperty('inert', true);
});

test('the mobile nav drawer closes via its close button', async ({ page }) => {
  await page.goto('/');
  await page.locator('#menu-toggle').click();
  await expect(page.locator('#mobile-drawer')).not.toHaveClass(/-translate-x-full/);

  await page.locator('#menu-close').click();
  await expect(page.locator('#mobile-drawer')).toHaveClass(/-translate-x-full/);
});

test('the desktop nav is hidden and the hamburger is shown on mobile viewports', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#menu-toggle')).toBeVisible();
});

test.describe('a phone held sideways', () => {
  test.use({ viewport: { width: 932, height: 430 } });

  test('shows the hamburger instead of a desktop nav that would overlap the name', async ({ page }) => {
    await page.goto('/work/');
    await expect(page.locator('#menu-toggle')).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeHidden();
  });
});

test.describe('desktop', () => {
  test.use({ viewport: { width: 1024, height: 768 } });

  test('shows the full nav and no hamburger', async ({ page }) => {
    await page.goto('/work/');
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
    await expect(page.locator('#menu-toggle')).toBeHidden();
  });
});
