import { useTodos } from "../hooks/useTodos";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos } = useTodos();

  return (
    <ul>
      {todos.map(t => (
        <TodoItem key={t.id} todo={t} />
      ))}
    </ul>
  );
}