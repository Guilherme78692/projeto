import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const text = inputValue.trim();
    if (!text) return;

    const newTask = { id: Date.now(), text };
    setTasks((prev) => [newTask, ...prev]);
    setInputValue("");
  }

  function handleRemove(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main className="container">
      <h1>Lista de Tarefas</h1>

      <form className="input-area" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Digite uma tarefa"
          value={inputValue}            
          onChange={(e) => setInputValue(e.target.value)} 
        />
        <button type="submit">Adicionar</button>
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <span>{task.text}</span>
            <button
              className="remove-btn"
              onClick={() => handleRemove(task.id)}
            >
              Remover
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
