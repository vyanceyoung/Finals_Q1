import { useState } from "react";
import { useTodos } from "../hooks/useTodos";

export default function EditTodoModal({ todo, onClose }: any) {
  const { updateTodo } = useTodos();
  const [title, setTitle] = useState(todo.title);

  const handleUpdate = () => {
    updateTodo(todo.id, { title });
    onClose();
  };

  return (
    <div style={{ background: "#00000080", position: "fixed", top: 0 }}>
      <div style={{ background: "white", padding: 20 }}>
        <input value={title} onChange={e => setTitle(e.target.value)} />
        <button onClick={handleUpdate}>Save</button>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}