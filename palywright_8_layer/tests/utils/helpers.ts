import { Page, Locator, expect } from '@playwright/test';

export async function retryAssertion(
  assertion: () => Promise<void>,
  maxAttempts: number = 3,
  delayMs: number = 500,
): Promise<void> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await assertion();
      return;
    } catch (e) {
      if (attempt === maxAttempts) throw e;
      await new Promise(r => setTimeout(r, delayMs));
    }
  }
}

export async function fillAndVerify(locator: Locator, value: string): Promise<void> {
  await locator.fill(value);
  await locator.press('Tab');
  await expect(locator).toHaveValue(value);
}

export async function getText(locator: Locator): Promise<string> {
  return (await locator.innerText()).trim();
}

export async function expectVisibleWithText(
  locator: Locator,
  text: string | RegExp,
): Promise<void> {
  await expect(locator).toBeVisible();
  await expect(locator).toContainText(text);
}

export async function navigateAndWait(page: Page, url: string): Promise<void> {
  await page.goto(url);
  await page.waitForLoadState('domcontentloaded');
}
