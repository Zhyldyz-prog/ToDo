import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  todos: [
    { id: 1, title: 'Изучить Redux', completed: false, description: 'Понять useSelector и useDispatch' },
    { id: 2, title: 'Сделать Todo-приложение', completed: false, description: 'CRUD + детали' },
  ],
  selectedTodoId: null, // храним ID выбранного todo для деталей
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // CREATE
    addTodo: (state, action) => {
      const newTodo = {
        id: Date.now(),
        title: action.payload.title,
        description: action.payload.description || '',
        completed: false,
      };
      state.todos.push(newTodo);
    },
    // UPDATE (редактирование текста и чекбокс)
    updateTodo: (state, action) => {
      const { id, updates } = action.payload;
      const todo = state.todos.find(todo => todo.id === id);
      if (todo) {
        Object.assign(todo, updates);
      }
    },
    // DELETE
    deleteTodo: (state, action) => {
      const id = action.payload;
      state.todos = state.todos.filter(todo => todo.id !== id);
      if (state.selectedTodoId === id) {
        state.selectedTodoId = null;
      }
    },
    // Установить ID для детального просмотра (GET ID DETAIL)
    setSelectedTodoId: (state, action) => {
      state.selectedTodoId = action.payload;
    },
    // Очистить выбранный ID
    clearSelectedTodoId: (state) => {
      state.selectedTodoId = null;
    },
  },
});

export const { addTodo, updateTodo, deleteTodo, setSelectedTodoId, clearSelectedTodoId } = todosSlice.actions;

// Селекторы (для useSelector)
export const selectAllTodos = (state) => state.todos.todos;
export const selectSelectedTodoId = (state) => state.todos.selectedTodoId;
export const selectSelectedTodo = (state) => {
  const { todos, selectedTodoId } = state.todos;
  if (selectedTodoId === null) return null;
  return todos.find(todo => todo.id === selectedTodoId) || null;
};

export default todosSlice.reducer;