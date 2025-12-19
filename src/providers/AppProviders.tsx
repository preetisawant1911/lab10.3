import React from 'react';
import { ThemeProvider } from '../contexts/ThemeContext';
import { FilterProvider } from '../contexts/FilterContext';
import { TodoProvider } from '../contexts/TodoContext';

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeProvider>
    <FilterProvider>
      <TodoProvider>{children}</TodoProvider>
    </FilterProvider>
  </ThemeProvider>
);
