import { useState } from "react";
import ToDo from "./ToDo";
import DiariesList from "./DiariesList";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, task: "Iemācīties React", completed: false },
    { id: 2, task: "Iemācīties Laravel", completed: true },
    { id: 3, task: "Nopirkt pienu", completed: false },
  ]);

  const [newTask, setNewTask] = useState("");

  function handleAdd(event) {
    event.preventDefault();

    const newTodo = {
      id: crypto.randomUUID(),
      task: newTask,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setNewTask("");
  }

  function handleDelete(id) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  function handleToggle(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  return (
    <>
      <h1>Veicamie uzdevumi</h1>

      {todos.map((todo) => {
        return (
          <ToDo
            key={todo.id}
            {...todo}
            onDelete={handleDelete}
            onToggle={handleToggle}
          />
        );
      })}

      <form onSubmit={handleAdd}>
        <label>
          <input
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
          />
        </label>
        <button type="submit">Pievienot</button>
      </form>

      <DiariesList />
    </>
  );
}

export default App;
