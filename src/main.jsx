import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import TaskPage from "./pages/TaskPage.jsx";
import ListPage from "./services/ListPage.jsx";
import "./index.css"; // ← Essencial para Tailwind funcionar

/**
 * Configuração das rotas do aplicativo usando React Router v6.
 * Cada objeto do array define uma rota com:
 * - `path`: URL da rota
 * - `element`: Componente a ser renderizado
 *
 * @type {Array<{path: string, element: JSX.Element}>}
 */
const router = createBrowserRouter([
  {
    path: "/", // Rota Home
    element: <App />,
  },
  {
    path: "/task", // Rota para detalhes da tarefa
    element: <TaskPage />,
  },
  {
    path: "/list", // Rota para lista paginada de tarefas
    element: <ListPage />,
  },
]);

// -------------------------------------------------
// Renderização principal do React
// -------------------------------------------------
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* RouterProvider aplica toda configuração de rotas */}
    <RouterProvider router={router} />
  </StrictMode>,
);
