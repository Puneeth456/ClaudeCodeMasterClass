# Page Object Model — SauceDemo Login Page

**URL:** https://www.saucedemo.com  
**Page Title:** Swag Labs

---

## Locator Summary

| Element | Type | Locator Strategy | Playwright Code |
|---|---|---|---|
| Username field | textbox | `getByPlaceholder` | `page.getByPlaceholder('Username')` |
| Password field | textbox | `getByPlaceholder` | `page.getByPlaceholder('Password')` |
| Login button | button | `getByRole` | `page.getByRole('button', { name: 'Login' })` |
| Accepted usernames heading | heading | `getByRole` | `page.getByRole('heading', { name: 'Accepted usernames are:' })` |
| Password hint heading | heading | `getByRole` | `page.getByRole('heading', { name: 'Password for all users:' })` |

---

## POM TypeScript File

**Suggested path:** `pages/login.page.ts`

```typescript
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly acceptedUsernamesHeading: Locator;
  readonly passwordHintHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.acceptedUsernamesHeading = page.getByRole('heading', { name: 'Accepted usernames are:' });
    this.passwordHintHeading = page.getByRole('heading', { name: 'Password for all users:' });
  }

  async navigate() {
    await this.page.goto('https://www.saucedemo.com');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginAsStandardUser() {
    await this.login('standard_user', 'secret_sauce');
  }

  async loginAsLockedOutUser() {
    await this.login('locked_out_user', 'secret_sauce');
  }

  async loginAsProblemUser() {
    await this.login('problem_user', 'secret_sauce');
  }

  async loginAsPerformanceGlitchUser() {
    await this.login('performance_glitch_user', 'secret_sauce');
  }

  async loginAsErrorUser() {
    await this.login('error_user', 'secret_sauce');
  }

  async loginAsVisualUser() {
    await this.login('visual_user', 'secret_sauce');
  }

  async getAcceptedUsernames(): Promise<string[]> {
    return ['standard_user', 'locked_out_user', 'problem_user', 'performance_glitch_user', 'error_user', 'visual_user'];
  }
}
```

---

## Test Data (from page hints)

| Key | Value |
|---|---|
| standard_user | secret_sauce |
| locked_out_user | secret_sauce |
| problem_user | secret_sauce |
| performance_glitch_user | secret_sauce |
| error_user | secret_sauce |
| visual_user | secret_sauce |
