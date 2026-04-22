import { useState } from "react";
import { useTodos } from "../hooks/useTodos";
import EditTodoModal from "./EditTodoModal";

export default function TodoItem({ todo }: any) {
  const { deleteTodo } = useTodos();
  const [open, setOpen] = useState(false);

  return (
    <li>
      {todo.title}

      <button onClick={() => deleteTodo(todo.id)}>Delete</button>
      <button onClick={() => setOpen(true)}>Edit</button>

      {open && (
        <EditTodoModal todo={todo} onClose={() => setOpen(false)} />
      )}
    </li>
  );
}