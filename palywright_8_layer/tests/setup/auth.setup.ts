import { test as setup, expect } from '@playwright/test';
import * as path from 'path';

const AUTH_FILE = path.join(__dirname, '../../playwright/.auth/user.json');

setup('authenticate as standard user', async ({ page }) => {
  const username = process.env.AUTH_USERNAME || 'tomsmith';
  const password = process.env.AUTH_PASSWORD || 'SuperSecretPassword!';

  await page.goto('/login');

  await page.getByLabel('Username').fill(username);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByRole('heading', { name: 'Secure Area' })).toBeVisible();

  await page.context().storageState({ path: AUTH_FILE });
});
