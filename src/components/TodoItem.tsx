import React from 'react';
import { Todo } from '../types';
import { Trash2, GripVertical } from 'lucide-react';

interface TodoItemProps {
  todo: Todo;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  index: number;
  onDragStart: (e: React.DragEvent<HTMLLIElement>, index: number) => void;
  onDragEnter: (e: React.DragEvent<HTMLLIElement>, index: number) => void;
  onDragEnd: () => void;
  onDrop: (e: React.DragEvent<HTMLLIElement>) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  toggleTodo,
  deleteTodo,
  index,
  onDragStart,
  onDragEnter,
  onDragEnd,
  onDrop,
}) => {
  return (
    <li
      draggable
      onDragStart={(e) => onDragStart(e, index)}
      onDragEnter={(e) => onDragEnter(e, index)}
      onDragEnd={onDragEnd}
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
      className="flex items-center bg-gray-800 p-3 rounded-lg mb-2 transition-all group cursor-grab"
    >
      <GripVertical className="text-gray-500 mr-2 opacity-50 group-hover:opacity-100 transition-opacity" size={20} />
      <div className="flex-grow flex items-center cursor-pointer" onClick={() => toggleTodo(todo.id)}>
        <span
          className={`w-5 h-5 mr-3 rounded-full border-2 ${
            todo.completed ? 'bg-indigo-500 border-indigo-500' : 'border-gray-500'
          } transition-all flex items-center justify-center`}
        >
          {todo.completed && <div className="w-2 h-2 bg-white rounded-full"></div>}
        </span>
        <span
          className={`flex-grow ${
            todo.completed ? 'line-through text-gray-500' : 'text-gray-200'
          } transition-all`}
        >
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => deleteTodo(todo.id)}
        className="text-gray-500 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
      >
        <Trash2 size={18} />
      </button>
    </li>
  );
};

export default TodoItem;
