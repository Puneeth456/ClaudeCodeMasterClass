import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class TodoPage extends BasePage {
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly todoCount: Locator;
  readonly filterAll: Locator;
  readonly filterActive: Locator;
  readonly filterCompleted: Locator;
  readonly clearCompleted: Locator;
  readonly mainSection: Locator;

  constructor(page: Page) {
    super(page);
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.locator('.todo-list li');
    this.todoCount = page.locator('.todo-count');
    this.filterAll = page.getByRole('link', { name: 'All' });
    this.filterActive = page.getByRole('link', { name: 'Active' });
    this.filterCompleted = page.getByRole('link', { name: 'Completed' });
    this.clearCompleted = page.getByRole('button', { name: 'Clear completed' });
    this.mainSection = page.locator('.main');
  }

  async goto(): Promise<void> {
    await this.navigate('/todomvc');
  }

  async addTodo(text: string): Promise<void> {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press('Enter');
  }

  async addTodos(items: string[]): Promise<void> {
    for (const item of items) {
      await this.addTodo(item);
    }
  }

  getTodoByName(name: string): Locator {
    return this.page.locator('.todo-list li').filter({ hasText: name });
  }

  async completeTodo(name: string): Promise<void> {
    const item = this.getTodoByName(name);
    await item.getByRole('checkbox').check();
  }

  async deleteTodo(name: string): Promise<void> {
    const item = this.getTodoByName(name);
    await item.hover();
    await item.getByRole('button', { name: 'Delete' }).click();
  }

  async editTodo(oldName: string, newName: string): Promise<void> {
    const item = this.getTodoByName(oldName);
    await item.locator('label').dblclick();
    const editInput = item.getByRole('textbox', { name: 'Edit' });
    await editInput.fill(newName);
    await editInput.press('Enter');
  }

  async expectTodoCount(count: number): Promise<void> {
    await expect(this.todoItems).toHaveCount(count);
  }

  async expectItemsLeft(count: number): Promise<void> {
    const label = count === 1 ? '1 item left' : `${count} items left`;
    await expect(this.todoCount).toContainText(label);
  }

  async expectTodoVisible(name: string): Promise<void> {
    await expect(this.getTodoByName(name)).toBeVisible();
  }

  async expectTodoCompleted(name: string): Promise<void> {
    const item = this.getTodoByName(name);
    await expect(item).toHaveClass(/completed/);
  }
}
