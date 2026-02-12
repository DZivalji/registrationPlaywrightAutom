import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../BasePage';

export class LoginPage extends BasePage {

  private createAccountLink: Locator;

  constructor(page: Page) {
    super(page);
    
    this.createAccountLink = page.getByRole('link', { name: 'Create New Account' });
  }

  async goto() {
    await this.page.goto("/index.html");
  }


  async expectRegistrationPageOpened() {
  await expect(this.page).toHaveURL(/.*register.html/);
  await expect(this.page.getByRole('heading', { name: 'Create Account' })).toBeVisible();
}

  async navigateToRegister() {
    await this.click(this.createAccountLink);
  }


  getDashboardHeading(): Locator {
    return this.page.getByRole('heading', { name: /Welcome Back/ });
  }
}