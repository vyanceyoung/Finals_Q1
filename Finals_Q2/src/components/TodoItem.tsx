import { useState } from "react";
import { useTodos } from "../hooks/useTodos";
import EditTodoModal from "./EditTodoModal";

export default function TodoItem({ todo }: any) {
  const { deleteTodo } = useTodos();
  const [open, setOpen] = useState(false);

  return (
    <div className="todo-item">
      <span>{todo.title}</span>

      <div className="button-group">
        <button className="btn-edit" onClick={() => setOpen(true)}>
          Edit
        </button>
        <button className="btn-delete" onClick={() => deleteTodo(todo.id)}>
          Delete
        </button>
      </div>

      {open && <EditTodoModal todo={todo} onClose={() => setOpen(false)} />}
    </div>
  );
}