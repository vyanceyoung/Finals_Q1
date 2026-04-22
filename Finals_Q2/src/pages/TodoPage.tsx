import AddTodoForm from "../components/AddTodoForm";
import TodoList from "../components/TodoList";

export default function TodoPage() {
  return (
    <div className="container">
      <div className="card">
        <h1> To do list</h1>
        <AddTodoForm />
        <TodoList />
        
      </div>
    </div>
  );
}