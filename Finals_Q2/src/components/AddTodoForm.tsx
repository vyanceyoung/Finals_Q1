import { useState } from "react";
import { useTodos } from "../hooks/useTodos";

export default function AddTodoForm() {
  const { addTodo } = useTodos();
  const [title, setTitle] = useState("");

  const handleSubmit = () => {
    if (!title.trim()) return;
    addTodo(title);
    setTitle("");
  };

  return (
    <div>
      <input
        placeholder="Enter a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className="btn-add" onClick={handleSubmit}>
        Add Task
      </button>
    </div>
  );
}