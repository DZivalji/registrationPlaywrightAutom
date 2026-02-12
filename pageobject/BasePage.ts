import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(url: string) {
    await this.page.goto(url);
  }

  async click(locator: Locator) {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  async fill(locator: Locator, value: string | number) {
  await locator.waitFor({ state: 'visible' });
  await locator.fill(String(value));
}

 async expectVisible(locator: Locator) {
    await expect(locator).toBeVisible();
  }

 async expectText(locator: Locator, text: string) {
  await expect(locator).toHaveText(text);
}
}
