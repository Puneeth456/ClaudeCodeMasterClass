import { test } from '../../fixtures/index';
import { createMixedTodoList } from '../../data/test-data';

test.describe('Todo filter tabs', () => {

  test.beforeEach(async ({ todoPage }) => {
    await todoPage.goto();
    const items = createMixedTodoList();
    await todoPage.addTodos(items.map(i => i.text));
    await todoPage.completeTodo(items[0].text);
  });

  test('All filter shows every todo', async ({ todoPage }) => {
    await todoPage.filterAll.click();
    await todoPage.expectTodoCount(3);
  });

  test('Active filter shows only incomplete todos', async ({ todoPage }) => {
    await todoPage.filterActive.click();
    await todoPage.expectTodoCount(2);
  });

  test('Completed filter shows only completed todos', async ({ todoPage }) => {
    await todoPage.filterCompleted.click();
    await todoPage.expectTodoCount(1);
  });

  test('Clear Completed removes all completed items', async ({ todoPage }) => {
    await todoPage.filterCompleted.click();
    await todoPage.clearCompleted.click();
    await todoPage.filterAll.click();
    await todoPage.expectTodoCount(2);
  });
});
