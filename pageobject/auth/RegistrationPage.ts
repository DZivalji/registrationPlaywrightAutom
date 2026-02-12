import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../BasePage';

export class RegistrationPage extends BasePage {
  private firstNameField: Locator;
  private lastNameField: Locator;
  private emailField: Locator;
  private phoneField: Locator;
  private streetField: Locator;
  private cityField: Locator;
  private zipField: Locator;
  private passwordField: Locator;
  private confirmPasswordField: Locator;
  private termsCheckbox: Locator;
  private newsletterCheckbox: Locator;
  private createAccountBtn: Locator;
  private loginLink: Locator;
  private errorMessage: Locator;
  private invalidEmailErrorMessage: Locator;
  private duplicateEmailErrorMessage: Locator;
 

  constructor(page: Page) {
    super(page);
    
    // Form fields
    this.firstNameField = page.getByRole('textbox', { name: 'First Name' });
    this.lastNameField = page.getByRole('textbox', { name: 'Last Name' });
    this.emailField = page.getByRole('textbox', { name: 'Email Address' });
    this.phoneField = page.getByRole('textbox', { name: 'Phone Number' });
    this.streetField = page.getByRole('textbox', { name: 'Street Address' });
    this.cityField = page.getByRole('textbox', { name: 'City' });
    this.zipField = page.getByRole('textbox', { name: 'ZIP Code' });
    this.passwordField = page.getByRole('textbox', { name: 'Password', exact: true });
    this.confirmPasswordField = page.getByRole('textbox', { name: 'Confirm Password' });
    
    // Checkboxes
    this.termsCheckbox = page.getByRole('checkbox', { name: 'I agree to the Terms and' });
    this.newsletterCheckbox = page.getByRole('checkbox', { name: 'Subscribe to newsletter' });
    
    // Button
    this.createAccountBtn = page.getByRole('button', { name: 'Create Account' });
    
    // Link
    this.loginLink = page.getByRole('link', { name: 'Already have an account? Login' });
    
    // Error message
    this.errorMessage = page.locator('[role="alert"]');
    this.invalidEmailErrorMessage = this.page.locator('#emailError');
    this.duplicateEmailErrorMessage = this.page.locator('#registerMessage');

  }

  async goto() {
    await this.page.goto('/register.html');
  }
 

async register(data: Partial<{
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  zip: string;
  password: string;
  confirmPassword: string;
  acceptTerms?: boolean;
  subscribeNewsletter?: boolean;
}>) {
  await this.goto();
 
  await this.fillRegistrationForm(data);
  await this.submitForm();
}

async expectRegistrationSuccess() {
  await expect(this.page).toHaveURL(/.*registered=true/);
  await expect(this.page.getByRole('heading', { name: 'Welcome Back' })).toBeVisible();
}

async expectPasswordMismatchError() {
  await this.expectVisible(
    this.page.getByText('Passwords do not match')
  ); 
}

async missingTermsError() {
  await this.expectVisible(
    this.page.getByText('You must accept the Terms and Conditions')
  ); 
}

async expectInvalidEmailError() {
  await this.expectVisible(this.invalidEmailErrorMessage);
  await this.expectText(
    this.invalidEmailErrorMessage,
    'Invalid email address'
  );
}

async expectDuplicateEmailError() {
  await this.expectVisible(this.duplicateEmailErrorMessage);
  await this.expectText(
    this.duplicateEmailErrorMessage,
    'User with this email already exists'
  );
}

  
  private async fillRegistrationForm(data: Partial<{
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    zip: string;
    password: string;
    confirmPassword: string;
    acceptTerms?: boolean;
    subscribeNewsletter?: boolean;
  }>) {
    if (data.firstName) await this.fill(this.firstNameField, data.firstName);
    if (data.lastName) await this.fill(this.lastNameField, data.lastName);
    if (data.email) await this.fill(this.emailField, data.email);
    if (data.phone) await this.fill(this.phoneField, data.phone);
    if (data.street) await this.fill(this.streetField, data.street);
    if (data.city) await this.fill(this.cityField, data.city);
    if (data.zip) await this.fill(this.zipField, data.zip);
    if (data.password) await this.fill(this.passwordField, data.password);
    if (data.confirmPassword) await this.fill(this.confirmPasswordField, data.confirmPassword);

    if (data.acceptTerms) {
      await this.click(this.termsCheckbox);
    }

    if (data.subscribeNewsletter) {
      await this.click(this.newsletterCheckbox);
    }
  }

  async submitForm() {
    await this.click(this.createAccountBtn);
  }

  async navigateToLogin() {
    await this.click(this.loginLink);
  }

   getFirstNameField(): Locator {
    return this.firstNameField;
  }

  getLastNameField(): Locator {
    return this.lastNameField;
  }

  getPhoneField(): Locator {
    return this.phoneField;
  }

  getStreetField(): Locator {
    return this.streetField;
  }

  getCityField(): Locator {
    return this.cityField;
  }

  getZipField(): Locator {
    return this.zipField;
  }

  getEmailField(): Locator {
    return this.emailField;
  }

  getPasswordField(): Locator {
    return this.passwordField;
  }

  getConfirmPasswordField(): Locator {
    return this.confirmPasswordField;
  }


  getCreateAccountButton(): Locator {
    return this.createAccountBtn;
  }

  getErrorMessageLocator(): Locator {
    return this.errorMessage;
  }

 
}
