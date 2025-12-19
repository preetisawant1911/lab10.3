import React, { useMemo } from 'react';
import { useTodos } from '../contexts/TodoContext';
import { useFilter } from '../contexts/FilterContext';
import { TodoItem } from './TodoItem';

export const TodoList: React.FC = () => {
  const { todos, clearCompleted } = useTodos();
  const { filter } = useFilter();

  const visible = useMemo(() => {
    if (filter === 'active') return todos.filter(t => !t.completed);
    if (filter === 'completed') return todos.filter(t => t.completed);
    return todos;
  }, [todos, filter]);

  if (visible.length === 0) {
    return <p className="empty">No todos yet! Add one above.</p>;
  }

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <>
      <ul className="todo-list">
        {visible.map(t => (
          <TodoItem key={t.id} todo={t} />
        ))}
      </ul>
      {completedCount > 0 && (
        <button onClick={clearCompleted} className="clear">
          Clear completed ({completedCount})
        </button>
      )}
    </>
  );
};
