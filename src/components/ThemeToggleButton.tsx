import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export const ThemeToggleButton: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const label = theme === 'light' ? '🌙 Switch to Dark' : '☀️ Switch to Light';
  return (
    <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
      {label}
    </button>
  );
};
