import { test, expect } from '../../fixtures/index';
import { VALID_USER, INVALID_USER } from '../../data/test-data';

test.describe('Login page @smoke', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should login with valid credentials @critical', async ({ loginPage }) => {
    await loginPage.login(VALID_USER.username, VALID_USER.password);
    await loginPage.expectSuccessMessage();
    await loginPage.expectRedirectToSecureArea();
  });

  test('should show error for invalid credentials', async ({ loginPage }) => {
    await loginPage.login(INVALID_USER.username, INVALID_USER.password);
    await loginPage.expectErrorMessage('Your username is invalid!');
  });

  test('should show error when submitting empty form', async ({ loginPage }) => {
    await loginPage.loginButton.click();
    await loginPage.expectErrorMessage();
  });

  test('should remain on login page after failed attempt', async ({ loginPage, page }) => {
    await loginPage.login(INVALID_USER.username, INVALID_USER.password);
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.usernameInput).toBeVisible();
  });
});
