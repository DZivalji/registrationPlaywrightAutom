import { test, expect } from '@playwright/test';
import { POManager } from '../../pageobject/POManager';

test.describe('Registration Page - Tests', () => {
  test('TC-REG-013: Navigate to Login Page', async ({ page }) => {
    const poManager = new POManager(page);
    const registrationPage = poManager.getRegistrationPage();

    await registrationPage.goto();
    await registrationPage.navigateToLogin();

    await expect(page).toHaveURL(/.*index.html/);
    await expect(page.getByRole('heading', { name: 'Welcome Back' })).toBeVisible();
  });
});
