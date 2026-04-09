import React from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoDetail from './components/TodoDetail';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Todo список с Redux</h1>
      <TodoForm />
      <hr />
      <TodoList />
      <hr />
      <TodoDetail />
    </div>
  );
}

export default App;