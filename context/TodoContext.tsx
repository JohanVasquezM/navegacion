import React, { createContext, useState, ReactNode } from 'react';
import { Todo } from '../types';

interface TodoContextProps {
  todos: Todo[];
  addTodo: (title: string, description?: string) => void;
}

export const TodoContext = createContext<TodoContextProps>({
  todos: [],
  addTodo: () => {},
});

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = (title: string, description?: string) => {
    const newTodo: Todo = { id: Date.now(), title, description };
    setTodos([...todos, newTodo]);
  };

  return (
    <TodoContext.Provider value={{ todos, addTodo }}>
      {children}
    </TodoContext.Provider>
  );
};