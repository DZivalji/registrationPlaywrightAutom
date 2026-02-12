import { test, expect } from '@playwright/test';
import { POManager } from '../../pageobject/POManager';

test.describe('Login Page - Tests', () => {
  test('TC-LOGIN-012: Navigate to Registration Page', async ({ page }) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();

    await loginPage.goto();
    await loginPage.navigateToRegister();

    await loginPage.expectRegistrationPageOpened();
  });
});
