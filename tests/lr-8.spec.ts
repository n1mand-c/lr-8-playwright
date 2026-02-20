import { test, expect } from '@playwright/test';

test('1) Form Authentication: успешный логин', async ({ page }) => {
    await page.goto('/login');

    await page.locator('#username').fill('tomsmith');
    await page.locator('#password').fill('SuperSecretPassword!');
    await page.locator('button[type="submit"]').click();

    await expect(page).toHaveURL(/\/secure/);
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
});

test('2) Checkboxes: включаем/выключаем', async ({ page }) => {
    await page.goto('/checkboxes');

    const cb1 = page.locator('input[type="checkbox"]').nth(0);
    const cb2 = page.locator('input[type="checkbox"]').nth(1);

    await cb1.check();
    await expect(cb1).toBeChecked();

    await cb2.uncheck();
    await expect(cb2).not.toBeChecked();
});

test('3) Dropdown: выбираем Option 2', async ({ page }) => {
    await page.goto('/dropdown');

    await page.locator('#dropdown').selectOption('2');
    await expect(page.locator('#dropdown')).toHaveValue('2');
});

test('4) Dynamic Loading: Example 2 показывает Hello World', async ({ page }) => {
    await page.goto('/dynamic_loading/2');

    await page.getByRole('button', { name: 'Start' }).click();

    const hello = page.locator('#finish h4');
    await expect(hello).toHaveText('Hello World!', { timeout: 15000 });
});

test('5) JavaScript Alerts: Confirm OK', async ({ page }) => {
    await page.goto('/javascript_alerts');

    page.once('dialog', async (dialog) => {
        await expect(dialog.type()).toBe('confirm');
        await dialog.accept(); // OK
    });

    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    await expect(page.locator('#result')).toHaveText('You clicked: Ok');
});