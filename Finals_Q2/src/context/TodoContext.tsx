import { createContext, useEffect, useState, type ReactNode } from "react";

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

type TodoContextType = {
  todos: Todo[];
  fetchTodos: () => Promise<void>;
  addTodo: (title: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  updateTodo: (id: string, updated: Partial<Todo>) => Promise<void>;
};

export const TodoContext = createContext<TodoContextType | null>(null);

const API_URL = "http://localhost:5141/api/todos";

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([]);

  const fetchTodos = async () => {
    const res = await fetch(API_URL);
    if (res.ok) setTodos(await res.json());
  };

  const addTodo = async (title: string) => {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, completed: false })
    });

    fetchTodos();
  };

  const deleteTodo = async (id: string) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchTodos();
  };

  const updateTodo = async (id: string, updated: Partial<Todo>) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated)
    });

    fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <TodoContext.Provider value={{
      todos,
      fetchTodos,
      addTodo,
      deleteTodo,
      updateTodo
    }}>
      {children}
    </TodoContext.Provider>
  );
};