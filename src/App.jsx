/**
 * @typedef {Object} Task
 * @property {number} id - Identificador único da tarefa
 * @property {string} title - Título da tarefa
 * @property {string} description - Descrição da tarefa
 * @property {boolean} completed - Indica se a tarefa foi concluída
 */

import { useEffect, useState } from "react";
import "./index.css";
import AddTask from "./componets/AddTask";
import Tasks from "./componets/Tasks";

/**
 * Componente principal do Gerenciador de Tarefas.
 * Gerencia estados, adiciona, remove e marca tarefas como concluídas.
 *
 * @component
 * @example
 * <App />
 */
function App() {
  // Estado principal das tarefas
  /** @type {Task[]} */
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );

  // -------------------------------------------------
  // Salva tarefas no localStorage sempre que houver alteração
  // -------------------------------------------------
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  /**
   * Marca ou desmarca uma tarefa como concluída
   * @param {number} taskId - ID da tarefa a ser atualizada
   */
  function onTaskClick(taskId) {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task,
    );
    setTasks(updatedTasks);
  }

  /**
   * Deleta uma tarefa pelo id
   * @param {number} taskId - ID da tarefa a ser removida
   */
  function onDeleteTaskClick(taskId) {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(updatedTasks);
  }

  /**
   * Adiciona uma nova tarefa
   * @param {string} title - Título da nova tarefa
   * @param {string} description - Descrição da nova tarefa
   */
  function onAddTask(title, description) {
    const newTask = {
      id: tasks.length + 1,
      title,
      description,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  }

  // -------------------------------------------------
  // Renderização do App
  // -------------------------------------------------
  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        {/* Título do App */}
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Gerenciador de Tarefas
        </h1>

        {/* Componente para adicionar nova tarefa */}
        <AddTask onAddTask={onAddTask} />

        {/* Componente para exibir lista de tarefas */}
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTaskClick={onDeleteTaskClick}
        />
      </div>
    </div>
  );
}

export default App;
