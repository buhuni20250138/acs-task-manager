import type { TaskInput } from '../types/task';

export interface LoginErrors {
  username?: string;
  password?: string;
}

export function validateLogin(username: string, password: string): LoginErrors {
  const errors: LoginErrors = {};

  if (username.trim() === '') {
    errors.username = 'Username is required';
  } else if (username.trim().length < 3) {
    errors.username = 'Username must be at least 3 characters';
  }

  if (password === '') {
    errors.password = 'Password is required';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  return errors;
}

export type TaskErrors = Partial<Record<keyof TaskInput, string>>;

export function validateTask(values: TaskInput): TaskErrors {
  const errors: TaskErrors = {};
  const title = values.title.trim();

  if (title === '') {
    errors.title = 'Title is required';
  } else if (title.length < 3) {
    errors.title = 'Title must be at least 3 characters';
  } else if (title.length > 60) {
    errors.title = 'Title must be 60 characters or fewer';
  }

  if (values.description.length > 200) {
    errors.description = 'Description must be 200 characters or fewer';
  }

  if (values.category.trim() === '') {
    errors.category = 'Category is required';
  }

  if (values.dueDate === '') {
    errors.dueDate = 'Due date is required';
  }

  return errors;
}