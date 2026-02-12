import { test, expect } from '@playwright/test';
import { POManager } from '../../pageobject/POManager';
import {generateValidRegistrationData} from '../../data/registration';

test.describe('Registration Page - Tests', () => {
  test ('TC-REG-001: Successful Registration with Valid Data', async ({ page }) => {
    const poManager = new POManager(page);
    const registrationPage = poManager.getRegistrationPage();
    const userData = generateValidRegistrationData();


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

    await registrationPage.expectRegistrationSuccess();
  });
});
