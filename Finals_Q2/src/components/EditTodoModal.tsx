import { useState } from "react";
import { useTodos } from "../hooks/useTodos";

export default function EditTodoModal({ todo, onClose }: any) {
  const { updateTodo } = useTodos();
  const [title, setTitle] = useState(todo.title);

  const handleSave = () => {
    updateTodo(todo.id, { title });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h3>Edit Task</h3>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <button className="btn-add" onClick={handleSave}>Save</button>
        <button className="btn-delete" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}