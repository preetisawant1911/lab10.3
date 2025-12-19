import React from 'react';
import { AppProviders } from './providers/AppProviders';
import { ThemeToggleButton } from './components/ThemeToggleButton';
import { TodoInput } from './components/TodoInput';
import { FilterButtons } from './components/FilterButtons';
import { TodoList } from './components/TodoList';
import './styles/theme.css';

export default function App() {
  return (
    <AppProviders>
      <main className="app">
        <ThemeToggleButton />
        <h1>What needs to be done?</h1>
        <TodoInput />
        <FilterButtons />
        <TodoList />
      </main>
    </AppProviders>
  );
}
