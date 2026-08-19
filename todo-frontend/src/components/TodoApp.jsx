import { useState, useEffect } from "react";
import { addItemToServer, getTodoItems, deleteTodoFromServer, toggleComplete } from "../services/api";

// let initialTodos = [
//   { id: 1, text: "Set up Express server", completed: true, deadline: null },
//   { id: 2, text: "Connect MongoDB", completed: false, deadline: "2026-08-19" },
// ];

export default function TodoApp() {
  // const [todos, setTodos] = useState(initialTodos);
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [deadlineInput, setDeadlineInput] = useState("");

  useEffect(() => {
    ;(async () => {
      const initialTodos = await getTodoItems();
      setTodos(initialTodos);
    })()
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    const localItem = await addItemToServer(text, deadlineInput);
    console.log(localItem);

    setTodos([
      ...todos,
      localItem,
    ]);

    setInput("");
    setDeadlineInput("");
  };

  const toggleTodo = async (id) => {
    const response = await toggleComplete(id);
    console.log(response);
    
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTodo = async (id) => {
    await deleteTodoFromServer(id);
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-start justify-center py-16 px-4">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-slate-800 mb-6">
          Todo
        </h1>

        <form onSubmit={addTodo} className="flex gap-2 mb-5">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a task"
            className="flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400"
          />

          <input
            type="date"
            value={deadlineInput}
            onChange={(e) => setDeadlineInput(e.target.value)}
            className="rounded-md border border-slate-300 bg-white px-2 py-2 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-400"
          />

          <button
            type="submit"
            className="rounded-md bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 transition-colors"
          >
            Add
          </button>
        </form>

        <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
          <ul className="divide-y divide-slate-100">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center gap-6 px-4 py-3 group"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="h-4 w-4 rounded border-slate-300 text-slate-800 focus:ring-slate-400"
                />

                <span
                  className={`flex-1 text-sm ${
                    todo.completed
                      ? "text-slate-400 line-through"
                      : "text-slate-700"
                  }`}
                >
                  {todo.text}
                </span>

                {todo.deadline && (
                  <span className="text-xs whitespace-nowrap text-slate-400 mr-10">
                    {todo.deadline}
                  </span>
                )}

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-slate-300 hover:text-red-500 text-sm"
                  aria-label="Delete task"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}