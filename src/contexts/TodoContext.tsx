import React, {
  createContext,
  useReducer,
  useEffect,
  useMemo,
  useCallback,
  useContext,
} from 'react';
import type { Todo } from '../types/todo';
import type { TodoContextValue } from '../types/context';

type Action =
  | { type: 'ADD'; text: string }
  | { type: 'TOGGLE'; id: string }
  | { type: 'DELETE'; id: string }
  | { type: 'EDIT'; id: string; newText: string }
  | { type: 'CLEAR_COMPLETED' };

function todoReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case 'ADD': {
      const text = action.text.trim();
      if (!text) return state;
      return [{ id: crypto.randomUUID(), text, completed: false }, ...state];
    }
    case 'TOGGLE':
      return state.map(t => (t.id === action.id ? { ...t, completed: !t.completed } : t));
    case 'DELETE':
      return state.filter(t => t.id !== action.id);
    case 'EDIT': {
      const newText = action.newText.trim();
      if (!newText) return state;
      return state.map(t => (t.id === action.id ? { ...t, text: newText } : t));
    }
    case 'CLEAR_COMPLETED':
      return state.filter(t => !t.completed);
    default:
      return state;
  }
}

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem('todos');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const TodoContext = createContext<TodoContextValue | null>(null);

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [todos, dispatch] = useReducer(todoReducer, [], loadTodos);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback((text: string) => dispatch({ type: 'ADD', text }), []);
  const toggleTodo = useCallback((id: string) => dispatch({ type: 'TOGGLE', id }), []);
  const deleteTodo = useCallback((id: string) => dispatch({ type: 'DELETE', id }), []);
  const editTodo = useCallback(
    (id: string, newText: string) => dispatch({ type: 'EDIT', id, newText }),
    []
  );
  const clearCompleted = useCallback(() => dispatch({ type: 'CLEAR_COMPLETED' }), []);

  const value = useMemo(
    () => ({ todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted }),
    [todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted]
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export function useTodos() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodos must be used within TodoProvider');
  return ctx;
}
