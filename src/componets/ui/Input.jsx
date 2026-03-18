/**
 * Componente de input reutilizável.
 *
 * @param {Object} props - Propriedades do componente.
 * @param {string} [props.type="text"] - Tipo do input (ex.: text, email, password).
 * @param {string} [props.className] - Classes CSS adicionais a serem aplicadas ao input.
 * @param {Record<string, any>} [props.rest] - Outras props que serão passadas para o elemento <input>.
 *
 * @returns {JSX.Element} Elemento <input> estilizado, com borda azul, destaque no foco, padding e cantos arredondados,
 * permitindo customização via `className` ou outras props.
 */
function Input({ type = "text", className = "", ...rest }) {
  return (
    <input
      type={type}
      className={`border-blue-300 outline-blue-400 px-4 py-2 rounded-md ${className}`}
      {...rest}
    />
  );
}

export default Input;
