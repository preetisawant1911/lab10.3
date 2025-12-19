import React from 'react';
import { useFilter } from '../contexts/FilterContext';

export const FilterButtons: React.FC = () => {
  const { filter, setFilter } = useFilter();
  const options: Array<'all' | 'active' | 'completed'> = ['all', 'active', 'completed'];

  return (
    <div className="filters">
      {options.map(opt => (
        <button
          key={opt}
          onClick={() => setFilter(opt)}
          className={filter === opt ? 'active' : ''}
          aria-pressed={filter === opt}
        >
          {opt[0].toUpperCase() + opt.slice(1)}
        </button>
      ))}
    </div>
  );
};
