import { test, expect } from '@playwright/test';
import { POManager } from '../../pageobject/POManager';
import { generateInvalidRegistrationData } from '../../data/registration';

test.describe('Registration Page - Functional Tests', () => {
  test('TC-REG-015: Invalid Email Format Validation', async ({ page }) => {
    const poManager = new POManager(page);
    const registrationPage = poManager.getRegistrationPage();
    const userData = generateInvalidRegistrationData().invalid_email;


 await registrationPage.register({
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      phone: userData.phone,
      street: userData.street,
      city: userData.city,
      zip: userData.zip,
      password: userData.password,
      confirmPassword: userData.confirmPassword,
      acceptTerms: true
    });

   await registrationPage.expectInvalidEmailError();
    await expect(page).toHaveURL(/.*register.html/);
  });
});

