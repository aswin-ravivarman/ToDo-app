import React, { useState } from "react";

function Todo() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task === "") return;

    setTasks([
      ...tasks,
      { text: task, completed: false }
    ]);

    setTask("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  return (
    <div className="container py-5">
      <h2>Simple To-Do List</h2>

      <input
        type="text"
        className="form-control w-50 mb-2"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button className="btn btn-primary mb-3" onClick={addTask}>
        Add
      </button>

      <ul className="list-group w-50">
        {tasks.map((t, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span
              onClick={() => toggleComplete(index)}
              style={{
                cursor: "pointer",
                textDecoration: t.completed ? "line-through" : "none"
              }}
            >
              {t.text}
            </span>

            <button
              className="btn btn-sm btn-danger"
              onClick={() => deleteTask(index)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
