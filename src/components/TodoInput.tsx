import React, { useState } from 'react';
import { useTodos } from '../contexts/TodoContext';

export const TodoInput: React.FC = () => {
  const { addTodo } = useTodos();
  const [text, setText] = useState('');

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        if (text.trim()) {
          addTodo(text);
          setText('');
        }
      }}
      className="todo-input"
    >
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="What needs to be done?"
        aria-label="Add todo"
      />
      <button type="submit">Add Todo</button>
    </form>
  );
};
