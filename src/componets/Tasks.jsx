/**
 * @typedef {Object} Task
 * @property {number} id - Identificador da tarefa
 * @property {string} title - Título da tarefa
 * @property {string} description - Descrição da tarefa
 * @property {boolean} completed - Indica se a tarefa foi concluída
 */

import { ChevronRightIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./ui/Button";

/**
 * Componente Tasks
 *
 * Exibe uma lista de tarefas com funcionalidades de:
 * - Marcar como concluída
 * - Visualizar detalhes
 * - Deletar
 * - Mostrar progresso
 *
 * @param {Object} props
 * @param {Task[]} props.tasks - Array de tarefas
 * @param {function(number): void} props.onTaskClick - Função chamada ao clicar em uma tarefa (toggle completed)
 * @param {function(number): void} props.onDeleteTaskClick - Função chamada ao deletar uma tarefa
 *
 * @component
 * @example
 * <Tasks
 *   tasks={[{id: 1, title: "Estudar", description: "JS", completed: false}]}
 *   onTaskClick={(id) => console.log(id)}
 *   onDeleteTaskClick={(id) => console.log("Deletar", id)}
 * />
 */
function Tasks({ tasks, onTaskClick, onDeleteTaskClick }) {
  const navigate = useNavigate();

  /**
   * Redireciona para a página de detalhes da tarefa.
   *
   * @param {Task} task - Tarefa selecionada
   */
  function onShowDetailsClick(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.description);
    navigate(`/task?${query.toString()}`);
  }

  return (
    <div>
      {/* Lista de tarefas */}
      {tasks && tasks.length > 0 && (
        <ul className="space-y-4 p-6 bg-blue-200 rounded-md shadow">
          {tasks.map((task) => (
            <li key={task.id} className="flex gap-2">
              {/* Botão para marcar a tarefa como concluída */}
              <Button
                onClick={() => onTaskClick(task.id)}
                className={`text-left p-2 bg-blue-600 w-full text-white py-1 rounded-md ${
                  task.completed ? "line-through" : ""
                }`}
              >
                {task.title}
              </Button>

              {/* Botão para mostrar detalhes da tarefa */}
              <Button
                title="Detalhes da tarefa"
                onClick={() => onShowDetailsClick(task)}
              >
                <ChevronRightIcon />
              </Button>

              {/* Botão para deletar a tarefa */}
              <Button
                className="bg-red-500 hover:bg-red-600"
                onClick={() => onDeleteTaskClick(task.id)}
                title="Deletar tarefa"
              >
                <TrashIcon />
              </Button>
            </li>
          ))}

          {/* Progresso de tarefas concluídas */}
          <h2 className="text-slate-600 font-bold text-center">
            {tasks.filter((t) => t.completed).length} de {tasks.length} tarefas
            concluídas
          </h2>
        </ul>
      )}

      {/* Mensagem quando todas as tarefas forem concluídas */}
      {tasks && tasks.length > 0 && tasks.every((t) => t.completed) && (
        <div className="mt-4 p-4 bg-green-200 rounded-md text-green-800 font-bold text-center">
          Parabéns! Todas as tarefas foram concluídas.
        </div>
      )}
    </div>
  );
}

export default Tasks;