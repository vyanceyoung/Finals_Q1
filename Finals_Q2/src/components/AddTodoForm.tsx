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
      <input value={title} onChange={e => setTitle(e.target.value)} />
      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}