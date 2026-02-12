import { test, expect } from '@playwright/test';
import { POManager } from '../../pageobject/POManager';
import {generateValidRegistrationData} from '../../data/registration';

test.describe('Registration Page - Empty Field Validations', () => {

  test('TC-REG-002: Empty First Name Validation', async ({ page }) => {
    const poManager = new POManager(page);

    const registrationPage = poManager.getRegistrationPage();
    
    const userData = generateValidRegistrationData();

     await registrationPage.register({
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

    const firstNameField = registrationPage.getFirstNameField();

    await expect(firstNameField).toBeFocused();

    await expect(page).toHaveURL(/.*register.html/);

  });

  test('TC-REG-003: Empty Email Validation', async ({ page }) => {
    const poManager = new POManager(page);

    const registrationPage = poManager.getRegistrationPage();

    const userData = generateValidRegistrationData();

    await registrationPage.goto();
   
     await registrationPage.register({
      firstName: userData.firstName,
      lastName: userData.lastName,
      phone: userData.phone,
      street: userData.street,
      city: userData.city,
      zip: userData.zip,
      password: userData.password,
      confirmPassword: userData.confirmPassword,
      acceptTerms: true
    });

    const emailField = registrationPage.getEmailField();

    await expect(emailField).toBeFocused();

    await expect(page).toHaveURL(/.*register.html/);

  });

  test('TC-REG-004: Empty Password Validation', async ({ page }) => {

    const poManager = new POManager(page);

    const registrationPage = poManager.getRegistrationPage();

    const userData =  generateValidRegistrationData();
    await registrationPage.goto();
   
   await registrationPage.register({
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      phone: userData.phone,
      street: userData.street,
      city: userData.city,
      zip: userData.zip,
      confirmPassword: userData.confirmPassword,
      acceptTerms: true
    });

    const passwordField = registrationPage.getPasswordField();

    await expect(passwordField).toBeFocused();

    await expect(page).toHaveURL(/.*register.html/);
  });

  test('TC-REG-005: Empty Confirm Password Validation', async ({ page }) => {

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
      acceptTerms: true
    });

    const confirmPasswordField = registrationPage.getConfirmPasswordField();

    await expect(confirmPasswordField).toBeFocused();

    await expect(page).toHaveURL(/.*register.html/);

  });

  test ('TC-REG-006: Terms Checkbox Required', async ({ page }) => {
    const poManager = new POManager(page);

    const registrationPage = poManager.getRegistrationPage();

    const userData = generateValidRegistrationData();

    await registrationPage.goto();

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
  
    });

    await registrationPage.missingTermsError();
    await expect(page).toHaveURL(/.*register.html/);
  });

  test('TC-REG-007: Empty Last Name Validation', async ({ page }) => {

    const poManager = new POManager(page);

    const registrationPage = poManager.getRegistrationPage();

    const userData = generateValidRegistrationData();

    await registrationPage.goto();
   

    await registrationPage.register({
      firstName: userData.firstName,
      email: userData.email,
      phone: userData.phone,
      street: userData.street,
      city: userData.city,
      zip: userData.zip,
      password: userData.password,
      confirmPassword: userData.confirmPassword,
      acceptTerms: true
    });

    const lastNameField = registrationPage.getLastNameField();

    await expect(lastNameField).toBeFocused();

    await expect(page).toHaveURL(/.*register.html/);
  });

  test('TC-REG-008: Empty Phone Validation', async ({ page }) => {

    const poManager = new POManager(page);

    const registrationPage = poManager.getRegistrationPage();

    const userData = generateValidRegistrationData();
    await registrationPage.goto();

    await registrationPage.register({
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      street: userData.street,
      city: userData.city,
      zip: userData.zip,
      password: userData.password,
      confirmPassword: userData.confirmPassword,
      acceptTerms: true
    });

    const phoneField = registrationPage.getPhoneField();

    await expect(phoneField).toBeFocused();
    

    await expect(page).toHaveURL(/.*register.html/);

  });

  test('TC-REG-009: Empty Street Validation', async ({ page }) => {
    
    const poManager = new POManager(page);

    const registrationPage = poManager.getRegistrationPage();

    const userData = generateValidRegistrationData();

    await registrationPage.register({
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      phone: userData.phone,
      city: userData.city,
      zip: userData.zip,
      password: userData.password,
      confirmPassword: userData.confirmPassword,
      acceptTerms: true
    });

    const streetField = registrationPage.getStreetField();

    await expect(streetField).toBeFocused();

    await expect(page).toHaveURL(/.*register.html/);

  });

  test('TC-REG-010: Empty City Validation', async ({ page }) => {
    const poManager = new POManager(page);

    const registrationPage = poManager.getRegistrationPage();

    const userData = generateValidRegistrationData();

    await registrationPage.register({
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      phone: userData.phone,
      street: userData.street,
      zip: userData.zip,
      password: userData.password,
      confirmPassword: userData.confirmPassword,
      acceptTerms: true
    });

    const cityField = registrationPage.getCityField();

    await expect(cityField).toBeFocused();

    await expect(page).toHaveURL(/.*register.html/);
  });

  test('TC-REG-011: Empty ZIP Validation', async ({ page }) => {
    const poManager = new POManager(page);

    const registrationPage = poManager.getRegistrationPage();

    const userData = generateValidRegistrationData();
    await registrationPage.goto();

    await registrationPage.register({
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      phone: userData.phone,
      street: userData.street,
      city: userData.city,
      password: userData.password,
      confirmPassword: userData.confirmPassword,
      acceptTerms: true
    });

    const zipField = registrationPage.getZipField();

    await expect(zipField).toBeFocused();


    await expect(page).toHaveURL(/.*register.html/);
  });
});

