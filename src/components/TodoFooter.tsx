import React from 'react';

interface TodoFooterProps {
  activeCount: number;
}

const TodoFooter: React.FC<TodoFooterProps> = ({ activeCount }) => {
  return (
    <div className="mt-6 text-center text-gray-500 text-sm">
      <p>
        {activeCount} {activeCount === 1 ? 'task' : 'tasks'} remaining
      </p>
    </div>
  );
};

export default TodoFooter;
