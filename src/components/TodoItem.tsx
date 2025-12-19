import React, { useState } from 'react';
import { useTodos } from '../contexts/TodoContext';
import type { Todo } from '../types/todo';

export const TodoItem: React.FC<{ todo: Todo }> = ({ todo }) => {
  const { toggleTodo, deleteTodo, editTodo } = useTodos();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const submitEdit = () => {
    const trimmed = text.trim();
    if (trimmed && trimmed !== todo.text) editTodo(todo.id, trimmed);
    setEditing(false);
  };

  return (
    <li className="todo-item">
      <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo.id)} />
      {editing ? (
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onBlur={submitEdit}
          onKeyDown={e => {
            if (e.key === 'Enter') submitEdit();
            if (e.key === 'Escape') {
              setText(todo.text);
              setEditing(false);
            }
          }}
          autoFocus
        />
      ) : (
        <span
          className={todo.completed ? 'completed' : ''}
          onDoubleClick={() => setEditing(true)}
          title="Double click to edit"
        >
          {todo.text}
        </span>
      )}
      <button onClick={() => deleteTodo(todo.id)} aria-label="Delete todo">
        Delete
      </button>
    </li>
  );
};
