import { test, expect } from '../../fixtures/index';
import { TODO_TEXTS, createTodoList } from '../../data/test-data';

test.describe('Todo CRUD operations @smoke @critical', () => {

  test.beforeEach(async ({ todoPage }) => {
    await todoPage.goto();
  });

  test('should add a new todo item', async ({ todoPage }) => {
    await todoPage.addTodo(TODO_TEXTS.BUY_GROCERIES);

    await todoPage.expectTodoCount(1);
    await todoPage.expectTodoVisible(TODO_TEXTS.BUY_GROCERIES);
    await todoPage.expectItemsLeft(1);
  });

  test('should add multiple todos and show correct count', async ({ todoPage }) => {
    const items = createTodoList(3);
    await todoPage.addTodos(items.map(i => i.text));

    await todoPage.expectTodoCount(3);
    await todoPage.expectItemsLeft(3);
  });

  test('should mark a todo as completed @smoke', async ({ todoPage }) => {
    await todoPage.addTodo(TODO_TEXTS.WRITE_TESTS);
    await todoPage.completeTodo(TODO_TEXTS.WRITE_TESTS);

    await todoPage.expectTodoCompleted(TODO_TEXTS.WRITE_TESTS);
  });

  test('should delete a todo item', async ({ todoPage }) => {
    await todoPage.addTodo(TODO_TEXTS.READ_BOOK);
    await todoPage.deleteTodo(TODO_TEXTS.READ_BOOK);

    await todoPage.expectTodoCount(0);
  });

  test('should edit an existing todo inline', async ({ todoPage }) => {
    await todoPage.addTodo(TODO_TEXTS.CALL_DENTIST);
    await todoPage.editTodo(TODO_TEXTS.CALL_DENTIST, 'Call the vet');

    await todoPage.expectTodoVisible('Call the vet');
    await expect(todoPage.getTodoByName(TODO_TEXTS.CALL_DENTIST)).toHaveCount(0);
  });
});
