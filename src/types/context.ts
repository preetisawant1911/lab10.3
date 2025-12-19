import type { Todo } from './todo';

export interface TodoContextValue {
  todos: Todo[];
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, newText: string) => void;
  clearCompleted: () => void;
}

export type Filter = 'all' | 'active' | 'completed';

export interface FilterContextValue {
  filter: Filter;
  setFilter: (f: Filter) => void;
}

export type Theme = 'light' | 'dark';
