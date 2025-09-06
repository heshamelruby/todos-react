import { useState } from "react";
import "./Todo.css";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

function Todo() {
  const [form, SetForm] = useState({
    task: "",
    email: "",
    phone: "",
    priority: "low",
    category: "",
  });
  const [todos, SetTodos] = useState([]);

  function handleChange(e) {
    const { name, value } = e.target;
    // console.log(name, value);
    SetForm((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  }
  function handleSubmit(e) {
    e.preventDefault();
    SetTodos([...todos, form]);
    SetForm({
      task: "",
      email: "",
      phone: "",
      priority: "low",
      category: "",
    });
  }

  function handleDelete(indexToDelete) {
    SetTodos(todos.filter((task, index) => index !== indexToDelete));
  }

  return (
    <div className="todo-container">
      <h2 className="todo-title">Todo List</h2>
      <TodoForm
        form={form}
        onFormChange={handleChange}
        onSubmit={handleSubmit}
      />
      <TodoList todos={todos} onDelete={handleDelete} />
    </div>
  );
}

export default Todo;
