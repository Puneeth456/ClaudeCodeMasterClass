import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class TTALoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly signUpLink: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('input[type="email"], input[name="email"]').first();
    this.passwordInput = page.locator('input[type="password"], input[name="password"]').first();
    this.submitButton = page.locator('button[type="submit"]').first();
    this.forgotPasswordLink = page.locator('a[href="/password/reset"]');
    this.signUpLink = page.locator('a[href="/register"]');
    this.errorMessage = page.locator('.error, .alert, [class*="error"], [class*="alert"]').first();
  }

  async goto(): Promise<void> {
    await this.page.goto('https://courses.thetestingacademy.com/login');
    await this.waitForPageLoad();
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async expectLoginSuccess(): Promise<void> {
    await expect(this.page).not.toHaveURL(/\/login/);
  }

  async expectLoginError(): Promise<void> {
    await expect(this.page).toHaveURL(/\/login/);
  }

  async expectForgotPasswordLinkVisible(): Promise<void> {
    await expect(this.forgotPasswordLink).toBeVisible();
  }

  async expectSignUpLinkVisible(): Promise<void> {
    await expect(this.signUpLink).toBeVisible();
  }
}
