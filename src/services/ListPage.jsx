/**
 * @typedef {Object} Task
 * @property {number} id - Identificador da tarefa
 * @property {string} title - Título da tarefa
 * @property {boolean} completed - Indica se a tarefa foi concluída
 */

/**
 * Página de listagem de tarefas.
 *
 * Exibe tarefas paginadas, permite deletar tarefas e mostra uma mensagem
 * recebida via query parameter `message`.
 *
 * @component
 * @example
 * <ListPage />
 */

import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

function ListPage() {
  // Hook para ler query params da URL
  const [searchParams] = useSearchParams();
  /** Mensagem opcional passada via query param */
  const message = searchParams.get("message");

  // Estado das tarefas atuais
  /** @type {Task[]} */
  const [tasks, setTasks] = useState([]);

  /** Estado de carregamento */
  const [loading, setLoading] = useState(true);

  /** Controle da página atual para paginação */
  const [page, setPage] = useState(1);
  const limit = 10; // Tarefas por página

  // -------------------------------------------------
  // Carrega as tarefas quando a página ou page mudar
  // -------------------------------------------------
  useEffect(() => {
    setLoading(true);

    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => {
        // Calcula intervalo de tarefas para a página atual
        const start = (page - 1) * limit;
        const end = start + limit;

        setTasks(data.slice(start, end)); // Atualiza o estado das tarefas
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [page]);

  /**
   * Remove uma tarefa pelo id
   * @param {number} id - ID da tarefa a ser removida
   */
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // -------------------------------------------------
  // Renderização
  // -------------------------------------------------
  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[700px] space-y-6">
        {/* Link para voltar para a Home */}
        <Link
          to="/"
          className="bg-blue-600 text-white p-2 rounded-md inline-block"
        >
          Voltar
        </Link>

        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Lista de Tarefas
        </h1>

        {/* Mensagem opcional via query param */}
        {message && (
          <div className="bg-green-200 text-green-800 p-4 rounded-md">
            {message}
          </div>
        )}

        {/* Estado de carregamento */}
        {loading ? (
          <p className="text-white text-center">Carregando...</p>
        ) : (
          <>
            {/* ---------- LISTA DE TAREFAS ---------- */}
            <ul className="space-y-3">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="bg-slate-200 p-4 rounded-md flex items-center justify-between"
                >
                  {/* Título da tarefa */}
                  <span className="text-slate-800">{task.title}</span>

                  {/* Wrapper para status e botão de exclusão */}
                  <div className="flex items-center space-x-2">
                    {/* Status da tarefa */}
                    <span
                      className={`text-sm font-bold ${
                        task.completed ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      {task.completed ? "Concluída" : "Pendente"}
                    </span>

                    {/* Botão de exclusão com ícone de lixeira */}
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="text-red-500 hover:text-red-800"
                      aria-label="Excluir tarefa"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          stroke="currentColor"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            {/* ---------- PAGINAÇÃO ---------- */}
            <div className="flex justify-between items-center mt-4">
              <button
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                className="bg-slate-300 px-4 py-2 rounded-md disabled:opacity-50"
                disabled={page === 1}
              >
                Anterior
              </button>

              <span className="text-white font-bold">Página {page}</span>

              <button
                onClick={() => setPage((prev) => prev + 1)}
                className="bg-slate-300 px-4 py-2 rounded-md"
              >
                Próxima
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ListPage;
