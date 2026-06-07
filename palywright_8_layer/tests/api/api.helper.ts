import { Page, Route, Request, Response } from '@playwright/test';

export interface MockRouteOptions {
  status?: number;
  contentType?: string;
  body: unknown;
  delay?: number;
}

export async function mockRoute(
  page: Page,
  urlPattern: string | RegExp,
  options: MockRouteOptions,
): Promise<void> {
  await page.route(urlPattern, async (route: Route) => {
    if (options.delay) {
      await new Promise(r => setTimeout(r, options.delay));
    }
    await route.fulfill({
      status: options.status ?? 200,
      contentType: options.contentType ?? 'application/json',
      body: JSON.stringify(options.body),
    });
  });
}

export async function abortRoute(
  page: Page,
  urlPattern: string | RegExp,
  reason: 'failed' | 'aborted' | 'timedout' = 'failed',
): Promise<void> {
  await page.route(urlPattern, route => route.abort(reason));
}

export async function waitForApiResponse(
  page: Page,
  urlPattern: string | RegExp,
): Promise<Response> {
  return page.waitForResponse(urlPattern);
}

export async function captureRequests(
  page: Page,
  urlPattern: string | RegExp,
  fn: () => Promise<void>,
): Promise<Request[]> {
  const captured: Request[] = [];
  await page.route(urlPattern, async (route) => {
    captured.push(route.request());
    await route.continue();
  });
  await fn();
  await page.unroute(urlPattern);
  return captured;
}
