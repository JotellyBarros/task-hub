# 📝 Gerenciador de Tarefas - React + Vite

Este é um projeto de **Gerenciador de Tarefas** desenvolvido com **React** e **Vite**, com foco em simplicidade, organização e produtividade.

---

## 🚀 Tecnologias Utilizadas

* React
* Vite
* JavaScript
* Docker (opcional)
* JSDoc (documentação)

---

## 📦 Como Executar o Projeto

### 🔧 Rodando localmente

```bash
npm install
npm run dev
```

Acesse no navegador:

```
http://localhost:5173
```

---

### 🐳 Rodando com Docker (WSL)

```bash
sudo docker run -it --rm -p 5173:5173 -v $(pwd):/app -w /app node:24-alpine sh -c "npm install && npm run dev"
```

---

### 🧪 Modo interativo (Docker)

```bash
sudo docker run -it --rm -p 5173:5173 -v $(pwd):/app -w /app node:24-alpine sh
```

---

## 📚 Documentação

### Gerar documentação com JSDoc

```bash
sudo docker run -it --rm -p 5174:5174 -v $(pwd):/app -w /app node:24-alpine sh -c "npm install jsdoc minami taffydb serve && npx jsdoc -c jsdoc.json && npx serve -s docs -l 5174"
```

Acesse:

```
http://localhost:5174
```

---

### 📖 VitePress

```bash
npx vitepress dev docs
```

---

## 📂 Estrutura do Projeto

```
├── docs/                # Documentação gerada (JSDoc / VitePress)
│   ├── fonts/
│   ├── scripts/
│   │   └── prettify/
│   └── styles/
│
├── node_modules/        # Dependências do projeto
│
├── public/              # Arquivos estáticos
│
├── src/                 # Código fonte
│   ├── assets/          # Imagens, ícones, etc.
│   ├── componets/       # Componentes React (UI reutilizável)
│   │   └── ui/
│   ├── pages/           # Páginas da aplicação
│   └── services/        # Regras de negócio / integração
│
├── jsdoc.json           # Configuração do JSDoc
├── package.json
└── README.md
```

---

## ✨ Funcionalidades

* ✅ Criar tarefas
* 📋 Listar tarefas
* ✔️ Marcar como concluída
* ❌ Remover tarefas

---

## 📌 Observações

* A pasta `node_modules` é gerada automaticamente (não deve ser versionada).
* O projeto pode ser executado tanto localmente quanto via Docker.
* A documentação pode ser acessada via JSDoc ou VitePress.

