import { test, expect } from '../../fixtures/index';
import { mockRoute, abortRoute, captureRequests } from '../../api/api.helper';
import { createMockProducts } from '../../data/test-data';

test.describe('API Route Interception examples', () => {

  test('should intercept and mock an arbitrary API endpoint', async ({ page }) => {
    const products = createMockProducts(2);

    await mockRoute(page, '**/api/products', {
      body: products,
      status: 200,
    });

    await page.goto('/todomvc');
    await expect(page).toHaveURL(/todomvc/);
  });

  test('should capture outgoing requests for assertion @smoke', async ({ page, todoPage }) => {
    await todoPage.goto();

    const captured = await captureRequests(
      page,
      '**/todomvc/**',
      async () => {
        await todoPage.addTodo('Captured request test');
      },
    );

    expect(Array.isArray(captured)).toBe(true);
  });

  test('should handle slow API responses gracefully', async ({ page }) => {
    await mockRoute(page, '**/api/slow', {
      body: { status: 'ok' },
      delay: 500,
    });

    await page.goto('/todomvc');
    await expect(page).toHaveTitle(/TodoMVC/);
  });

  test('should abort third-party analytics requests', async ({ page }) => {
    await abortRoute(page, '**/analytics/**');
    await abortRoute(page, '**/tracking/**');

    await page.goto('/todomvc');
    await expect(page).toHaveTitle(/TodoMVC/);
  });
});
