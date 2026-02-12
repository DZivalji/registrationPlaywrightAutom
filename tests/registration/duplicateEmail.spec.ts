import { test, expect } from '@playwright/test';
import { POManager } from '../../pageobject/POManager';
import { generateValidRegistrationData, generateSecondValidUser } from '../../data/registration';

import { APIHelpers } from '../../api/registrationApi';


test.describe('Registration Page - Tests', () => {
  test('TC-REG-016: Duplicate Email Validation', async ({ page }) => {
    const poManager = new POManager(page);
    const registrationPage = poManager.getRegistrationPage();
    const apiHelpers = new APIHelpers(page.request);
    const userData = generateValidRegistrationData();
    const userData2 = generateSecondValidUser();

    
    await apiHelpers.registerUser(userData);
   
    
    await registrationPage.register({
      firstName: userData2.firstName,
      lastName: userData2.lastName,
      email: userData.email, 
      phone: userData2.phone,
      street: userData2.street,
      city: userData2.city,
      zip: userData2.zip,
      password: userData2.password,
      confirmPassword: userData2.confirmPassword,
      acceptTerms: true
    });

   
   await registrationPage.expectDuplicateEmailError();
    
   
  await expect(page).toHaveURL(/.*register.html/);
  });
});
