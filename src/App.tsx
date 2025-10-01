import React, { useRef } from 'react';
import { Todo } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import TodoInput from './components/TodoInput';
import TodoItem from './components/TodoItem';
import TodoFooter from './components/TodoFooter';

function App() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  
  const handleDragStart = (e: React.DragEvent<HTMLLIElement>, position: number) => {
    dragItem.current = position;
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnter = (e: React.DragEvent<HTMLLIElement>, position: number) => {
    dragOverItem.current = position;
  };
  
  const handleDragEnd = () => {
    if (dragItem.current !== null && dragOverItem.current !== null) {
      const newTodos = [...todos];
      const draggedItemContent = newTodos.splice(dragItem.current, 1)[0];
      newTodos.splice(dragOverItem.current, 0, draggedItemContent);
      dragItem.current = null;
      dragOverItem.current = null;
      setTodos(newTodos);
    }
  };

  const activeCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md mx-auto">
        <div className="bg-gray-800/50 backdrop-blur-sm shadow-2xl shadow-indigo-900/20 rounded-xl p-6 md:p-8 border border-gray-700">
          <header className="mb-6">
            <h1 className="text-3xl font-bold text-center text-gray-100 tracking-wider">
              To-Do List
            </h1>
          </header>
          <main>
            <TodoInput addTodo={addTodo} />
            <ul>
              {todos.map((todo, index) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  toggleTodo={toggleTodo}
                  deleteTodo={deleteTodo}
                  index={index}
                  onDragStart={handleDragStart}
                  onDragEnter={handleDragEnter}
                  onDragEnd={handleDragEnd}
                  onDrop={handleDragEnd}
                />
              ))}
            </ul>
            {todos.length > 0 && <TodoFooter activeCount={activeCount} />}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
