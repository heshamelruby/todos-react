import React from "react";

function TodoForm({ form, onFormChange, onSubmit }) {
  return (
    <form className="todo-form" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Enter Task"
        name="task"
        value={form.task}
        onChange={onFormChange}
        className="form-input"
      />
      <input
        type="email"
        placeholder="Enter Your Email"
        name="email"
        value={form.email}
        onChange={onFormChange}
        className="form-input"
      />
      <input
        type="tel"
        placeholder="Enter Your Phone"
        name="phone"
        value={form.phone}
        onChange={onFormChange}
        className="form-input"
      />
      <div className="priority-section">
        <label className="priority-label">Priority</label>
        <div className="priority-options">
          <label className="radio-label">
            <input
              type="radio"
              name="priority"
              value="low"
              checked={form.priority === "low"}
              onChange={onFormChange}
            />
            <span>Low</span>
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name="priority"
              value="medium"
              checked={form.priority === "medium"}
              onChange={onFormChange}
            />
            <span>Medium</span>
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name="priority"
              value="high"
              checked={form.priority === "high"}
              onChange={onFormChange}
            />
            <span>High</span>
          </label>
        </div>
      </div>
      <select
        name="category"
        value={form.category}
        onChange={onFormChange}
        className="form-select"
      >
        <option value="">Select Category</option>
        <option value="work">Work</option>
        <option value="home">Home</option>
        <option value="personal">Personal</option>
      </select>
      <button type="submit" className="submit-btn">
        Add Todo
      </button>
    </form>
  );
}

export default TodoForm;
