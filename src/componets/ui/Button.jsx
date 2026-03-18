import { ReactNode } from "react";

/**
 * Componente de botão reutilizável.
 *
 * @param {Object} props - Propriedades do componente.
 * @param {ReactNode} props.children - Conteúdo que será exibido dentro do botão.
 * @param {string} [props.className] - Classes CSS adicionais a serem aplicadas ao botão.
 * @param {Record<string, any>} [props.rest] - Outras props que serão passadas para o elemento <button>.
 *
 * @returns {JSX.Element} Elemento <button> estilizado, com possibilidade de customização via `className` ou outras props.
 */
function Button({ children, className = "", ...rest }) {
  return (
    <button
      className={`bg-blue-600 text-white p-2 rounded-md ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;
