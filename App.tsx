import React from 'react';
import { TodoProvider } from './context/TodoContext';
import RootNavigator from './navigation/RootNavigator';

export default function App() {
  return (
    <TodoProvider>
      <RootNavigator />
    </TodoProvider>
  );
}
