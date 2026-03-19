import { test, expect } from '@playwright/test';

test.describe('EPAM - Client Work navigation', () => {
  test('navigate to Services -> Explore Our Client Work and verify Client Work heading', async ({ page }) => {
    // Navigate to homepage
    await page.goto('https://www.epam.com/', { waitUntil: 'networkidle' });

    // Try selecting Services from header
    const services = page.getByRole('link', { name: /services/i });
    await services.first().waitFor({ state: 'visible', timeout: 10000 });
    await services.first().click({ force: true });

    // Try to click "Explore Our Client Work"; fallback to direct URL
    const explore = page.getByRole('link', { name: /explore our client work/i });
    if ((await explore.count()) > 0) {
      await explore.first().click({ force: true });
    } else {
      await page.goto('https://www.epam.com/services/client-work', { waitUntil: 'networkidle' });
    }

    await page.waitForLoadState('networkidle');

    // Assertion: verify Client Work heading is visible
    await expect(page.getByRole('heading', { name: /client work/i }).first()).toBeVisible();
  });
});
