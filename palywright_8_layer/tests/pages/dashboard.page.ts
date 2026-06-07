import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class DashboardPage extends BasePage {
  readonly heading: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Secure Area' });
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
  }

  async goto(): Promise<void> {
    await this.navigate('/secure');
  }

  async expectHeadingVisible(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }
}
