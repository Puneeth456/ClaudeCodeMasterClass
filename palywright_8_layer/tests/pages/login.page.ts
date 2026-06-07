import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly flashMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.flashMessage = page.locator('#flash');
  }

  async goto(): Promise<void> {
    await this.navigate('/login');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectSuccessMessage(): Promise<void> {
    await expect(this.flashMessage).toContainText('You logged into a secure area!');
  }

  async expectErrorMessage(message?: string): Promise<void> {
    await expect(this.flashMessage).toBeVisible();
    if (message) {
      await expect(this.flashMessage).toContainText(message);
    }
  }

  async expectRedirectToSecureArea(): Promise<void> {
    await this.expectURL('/secure');
  }
}
