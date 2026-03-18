/**
 * Página de detalhes de uma tarefa.
 *
 * Esta página lê os parâmetros da URL (`title` e `description`) usando
 * o hook `useSearchParams` do React Router e exibe os detalhes da tarefa.
 *
 * Inclui um botão que sempre redireciona para a página inicial (Home).
 *
 * @component
 * @example
 * <TaskPage />
 */

import { useSearchParams, useNavigate } from "react-router-dom";

function TaskPage() {
  // Hook para ler os parâmetros da URL
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Título da tarefa passado como query param
  /** @type {string | null} */
  const taskTitle = searchParams.get("title");

  // Descrição da tarefa passada como query param
  /** @type {string | null} */
  const taskDescription = searchParams.get("description");

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      {/* Container centralizado */}
      <div className="w-[500px] space-y-6">
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Detalhes da Tarefa
        </h1>

        {/* Card com detalhes da tarefa */}
        <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
          {/* Título da tarefa */}
          <h1 className="text-3xl text-slate-600 font-bold text-center">
            {taskTitle}
          </h1>

          {/* Descrição da tarefa */}
          <h2 className="text-2xl text-slate-600 text-center">
            {taskDescription}
          </h2>

          {/* Botão para voltar para Home */}
          <button
            onClick={() => navigate("/")} // sempre vai para Home
            className="bg-blue-600 text-white p-2 rounded-md block mx-auto"
          >
            Voltar
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
