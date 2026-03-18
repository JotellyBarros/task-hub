/**
 * Componente AddTask
 *
 * Permite ao usuário adicionar uma nova tarefa com título e descrição.
 * Inclui validação simples para campos vazios e limpa os inputs após adicionar.
 *
 * @component
 * @param {Object} props - Propriedades do componente
 * @param {function(string, string): void} props.onAddTask - Função chamada ao adicionar a tarefa,
 *        recebe `title` e `description` como argumentos.
 *
 * @example
 * <AddTask onAddTask={(title, description) => console.log(title, description)} />
 */
import { useState } from "react";
import Input from "./ui/Input";

function AddTask({ onAddTask }) {
  /**
   * Estado que armazena o título da tarefa.
   * @type {string}
   */
  const [title, setTitle] = useState("");

  /**
   * Estado que armazena a descrição da tarefa.
   * @type {string}
   */
  const [description, setDescription] = useState("");

  return (
    <div className="space-y-4 p-6 bg-blue-200 rounded-md shadow flex flex-col">
      {/* Input para o título da tarefa */}
      <Input
        type="text"
        placeholder="Digite o título da tarefa"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Input para a descrição da tarefa */}
      <Input
        type="text"
        placeholder="Digite a descrição da tarefa"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* Botão para adicionar a tarefa */}
      <button
        onClick={() => {
          // Validação simples para garantir que os campos não estejam vazios
          if (!title.trim() || !description.trim()) {
            alert("Por favor, preencha todos os campos.");
            return;
          }

          // Chama a função onAddTask recebida por props
          onAddTask(title, description);

          // Limpa os campos após adicionar a tarefa
          setTitle("");
          setDescription("");
        }}
        className="bg-blue-600 text-white p-2 rounded-md"
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTask;
