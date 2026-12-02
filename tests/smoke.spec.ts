import { expect, test } from '@playwright/test';

test.describe('Darb Jordan bilingual smoke flows', () => {
  test('switches locales preserving route, verifies RTL/LTR and zero console errors', async ({
    page
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/ar/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByText('وضع العرض التجريبي').first()).toBeVisible();
    await expect(page.locator('footer')).toContainText('صُنع بواسطة حيدروف');
    await expect(page.locator('footer')).toContainText('hayderov');

    await page.locator('[data-locale-switch]').click();
    await expect(page).toHaveURL(/\/en\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.locator('footer')).toContainText('Made by hayderov');
    await expect(page.locator('footer')).toContainText('حيدروف');

    await page.goto('/en/destinations/');
    for (const region of ['Petra', 'Wadi Rum', 'Dead Sea', 'Jerash', 'Aqaba']) {
      await expect(page.getByRole('heading', { name: region }).first()).toBeVisible();
    }

    await page.getByRole('link', { name: 'Petra', exact: true }).first().click();
    await expect(page).toHaveURL(/\/en\/destinations\/petra\/$/);
    await page.locator('[data-locale-switch]').click();
    await expect(page).toHaveURL(/\/ar\/destinations\/petra\/$/);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');

    expect(errors).toEqual([]);
  });

  test('completes package selection, JOD price estimator, and pre-filled WhatsApp inquiry', async ({
    page
  }) => {
    await page.goto('/en/packages/');

    await page.getByRole('button', { name: 'Desert & canyons' }).click();
    await expect(page.getByRole('heading', { name: 'Petra Dawn & Wadi Rum Escape' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Grand Jordan Circuit' })).toBeHidden();

    await page.getByRole('button', { name: 'All itineraries' }).click();
    await page.getByRole('link', { name: 'Rose Rock & Red Sea Trilogy' }).first().click();
    await expect(page).toHaveURL(/\/en\/packages\/southern-trilogy\/$/);

    const estimator = page.locator('#estimator');
    await estimator.scrollIntoViewIfNeeded();

    await expect(page.getByTestId('tier-card-heritage')).toContainText(/JOD/i);
    await expect(page.getByTestId('tier-card-boutique')).toContainText('+35%');
    await expect(page.getByTestId('style-card-private')).toContainText('+JOD 45');
    await expect(page.getByTestId('estimator-breakdown')).toBeVisible();

    const totalLocator = page.getByTestId('estimator-total');
    await expect(totalLocator).toBeVisible();
    const initialTotal = await totalLocator.innerText();

    const increaseBtn = page.getByRole('button', { name: 'Increase travelers' });
    await increaseBtn.click();
    await increaseBtn.click();

    await page.getByRole('checkbox', { name: /Petra by Night/i }).check();

    await expect(totalLocator).not.toHaveText(initialTotal);
    const updatedTotal = await totalLocator.innerText();
    expect(updatedTotal).toMatch(/JOD|د\.أ/);

    await page.getByTestId('estimator-contact-cta').click();
    await expect(page).toHaveURL(/\/en\/contact\/\?package=southern-trilogy&travelers=4/);

    const nameInput = page.getByLabel('Your name');
    await expect(nameInput).toHaveAttribute('required', '');
    await page.getByTestId('contact-whatsapp-link').click();
    await expect(page).toHaveURL(/\/en\/contact\/\?/);
    await expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByTestId('name-error')).toBeVisible();
    await expect(nameInput).toBeFocused();

    await nameInput.fill('Layla Khoury');
    await expect(page.getByTestId('name-error')).toBeHidden();

    const todayIso = await page.evaluate(() => {
      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    });
    const nextYear = new Date().getFullYear() + 1;
    const futureIso = `${nextYear}-05-15`;

    await page.getByRole('button', { name: /Preferred arrival date/i }).click();
    await expect(page.locator(`[data-date="${todayIso}"]`)).toBeDisabled();

    await page.getByRole('button', { name: 'Year', exact: true }).click();
    await page.locator(`[data-year="${nextYear}"]`).click();
    await page.getByRole('button', { name: 'Month', exact: true }).click();
    await page.locator('[data-month="4"]').click();
    await page.locator(`[data-date="${futureIso}"]`).click();

    await page.getByRole('button', { name: /Accommodation tier/i }).click();
    await page.getByRole('option', { name: /Luxury/i }).click();

    const preview = page.getByTestId('whatsapp-message-preview');
    await expect(preview).toContainText('Rose Rock & Red Sea Trilogy');
    await expect(preview).toContainText('Travelers: 4');
    await expect(preview).toContainText('Petra by Night candlelit walk');
    await expect(preview).toContainText('Layla Khoury');
    await expect(preview).toContainText(futureIso);

    const waHref = await page.getByTestId('contact-whatsapp-link').getAttribute('href');
    expect(waHref).toMatch(/^https:\/\/wa\.me\/962700000000\?text=/);
    expect(decodeURIComponent(waHref ?? '')).toContain('Rose Rock & Red Sea Trilogy');
  });

  test('renders mobile RTL cleanly without horizontal overflow and supports mobile menu', async ({
    page
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/ar/');

    const faviconHref = await page.locator('link[rel="icon"]').first().getAttribute('href');
    expect(faviconHref).toBe('/favicon.svg?v=4');

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    expect(overflow).toBe(false);

    const menuToggle = page.locator('#mobile-menu-toggle');
    await expect(menuToggle).toBeVisible();
    await menuToggle.click();
    await expect(page.locator('#mobile-nav-drawer')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-nav-drawer')).toBeHidden();

    const estimator = page.locator('#estimator');
    await estimator.scrollIntoViewIfNeeded();
    await expect(page.getByTestId('estimator-total')).toBeVisible();
  });

  test('fits narrow iPhone English & Arabic contact layout cleanly without right-edge overflow', async ({
    page
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });

    for (const route of ['/en/contact/', '/ar/contact/', '/en/packages/']) {
      await page.goto(route);
      const metrics = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const sw = document.documentElement.scrollWidth;
        const formCard = document.querySelector('[data-testid="contact-builder-card"]');
        const previewCard = document.querySelector('[data-testid="contact-preview-card"]');
        const buttons = Array.from(document.querySelectorAll('main button, main input, main pre'));
        const maxRight = buttons.reduce((max, el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 ? Math.max(max, Math.round(r.right)) : max;
        }, 0);
        return {
          vw,
          sw,
          maxRight,
          formRight: formCard ? Math.round(formCard.getBoundingClientRect().right) : 0,
          previewRight: previewCard ? Math.round(previewCard.getBoundingClientRect().right) : 0
        };
      });
      expect(metrics.sw).toBeLessThanOrEqual(metrics.vw);
      expect(metrics.maxRight).toBeLessThanOrEqual(metrics.vw);
      if (metrics.formRight > 0) {
        expect(metrics.formRight).toBeLessThanOrEqual(metrics.vw - 12);
      }
      if (metrics.previewRight > 0) {
        expect(metrics.previewRight).toBeLessThanOrEqual(metrics.vw - 12);
      }
    }
  });
});
