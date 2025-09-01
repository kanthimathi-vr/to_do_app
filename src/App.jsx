import React from 'react';
import TodoList from './components/TodoList';

const App = () => {
  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center p-4">
      <TodoList />
    </div>
  );
};

export default App;
