import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectSelectedTodo, clearSelectedTodoId } from '../features/todos/todosSlice';

const TodoDetail = () => {
  const selectedTodo = useSelector(selectSelectedTodo);
  const dispatch = useDispatch();

  if (!selectedTodo) {
    return <p>Нажмите "Детали" у любой задачи, чтобы увидеть полную информацию.</p>;
  }

  return (
    <div style={{ border: '2px solid green', marginTop: '20px', padding: '12px' }}>
      <h3>Детали задачи (ID: {selectedTodo.id})</h3>
      <p><strong>Название:</strong> {selectedTodo.title}</p>
      <p><strong>Описание:</strong> {selectedTodo.description || '— нет —'}</p>
      <p><strong>Статус:</strong> {selectedTodo.completed ? 'Выполнено' : 'Не выполнено'}</p>
      <button onClick={() => dispatch(clearSelectedTodoId())}>Закрыть</button>
    </div>
  );
};

export default TodoDetail;