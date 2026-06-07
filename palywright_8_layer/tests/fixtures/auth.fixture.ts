import { test as base } from '@playwright/test';
import * as path from 'path';

const AUTH_FILE = path.join(__dirname, '../../playwright/.auth/user.json');

type AuthFixtures = {
  authenticatedPage: import('@playwright/test').Page;
};

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: AUTH_FILE,
    });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },
});
