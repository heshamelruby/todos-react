import React from "react";

function TodoItem({ todo, index, onDelete }) {
  return (
    <li className="todo-item">
      <div className="todo-content">
        <span className="todo-field todo-task">{todo.task}</span>
        <span className="todo-field todo-email">{todo.email}</span>
        <span className="todo-field todo-phone">{todo.phone}</span>
        <span
          className={`todo-field todo-priority priority-${todo.priority}`}
        >
          {todo.priority}
        </span>
        <span className="todo-field todo-category">{todo.category}</span>
        <button
          className="delete-btn"
          onClick={() => onDelete(index)}
          title="Delete todo"
        >
          ×
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
