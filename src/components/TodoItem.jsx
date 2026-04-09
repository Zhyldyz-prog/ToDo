import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateTodo, deleteTodo, setSelectedTodoId } from '../features/todos/todosSlice';

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDesc, setEditDesc] = useState(todo.description || '');

  const handleUpdate = () => {
    if (editTitle.trim()) {
      dispatch(updateTodo({
        id: todo.id,
        updates: { title: editTitle, description: editDesc }
      }));
      setIsEditing(false);
    }
  };

  const toggleCompleted = () => {
    dispatch(updateTodo({
      id: todo.id,
      updates: { completed: !todo.completed }
    }));
  };

  return (
    <div style={{ border: '1px solid gray', margin: '8px 0', padding: '8px' }}>
      {isEditing ? (
        <div>
          <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
          <input value={editDesc} onChange={(e) => setEditDesc(e.target.value)} placeholder="Описание" />
          <button onClick={handleUpdate}>Сохранить</button>
          <button onClick={() => setIsEditing(false)}>Отмена</button>
        </div>
      ) : (
        <div>
          <input type="checkbox" checked={todo.completed} onChange={toggleCompleted} />
          <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            {todo.title}
          </span>
          <button onClick={() => dispatch(deleteTodo(todo.id))}>Удалить</button>
          <button onClick={() => setIsEditing(true)}>Редактировать</button>
          <button onClick={() => dispatch(setSelectedTodoId(todo.id))}>Детали</button>
        </div>
      )}
    </div>
  );
};

export default TodoItem;