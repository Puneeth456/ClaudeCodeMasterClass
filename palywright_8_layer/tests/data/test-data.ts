import type { TodoItem, UserCredentials, ApiMockProduct } from './types';

export const VALID_USER: UserCredentials = {
  username: process.env.AUTH_USERNAME || 'tomsmith',
  password: process.env.AUTH_PASSWORD || 'SuperSecretPassword!',
};

export const INVALID_USER: UserCredentials = {
  username: 'invalid@example.com',
  password: 'WrongPassword',
};

export const TODO_TEXTS = {
  BUY_GROCERIES: 'Buy groceries',
  WRITE_TESTS: 'Write Playwright tests',
  READ_BOOK: 'Read a book',
  CALL_DENTIST: 'Call the dentist',
} as const;

export function createTodoList(count: number): TodoItem[] {
  return Array.from({ length: count }, (_, i) => ({
    text: `Todo item ${i + 1}`,
    completed: false,
  }));
}

export function createMixedTodoList(): TodoItem[] {
  return [
    { text: TODO_TEXTS.BUY_GROCERIES, completed: true },
    { text: TODO_TEXTS.WRITE_TESTS, completed: false },
    { text: TODO_TEXTS.READ_BOOK, completed: false },
  ];
}

export function createMockProducts(count: number = 3): ApiMockProduct[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Mock Product ${i + 1}`,
    price: parseFloat(((i + 1) * 9.99).toFixed(2)),
  }));
}
