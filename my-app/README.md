# Lista de Tarefas (Todo List)

Aplicação de Lista de Tarefas construída com foco em Hooks avançados, Hooks customizados, Context API e memoization. Estilo com Tailwind CSS e abordagem mobile-first.

## Tecnologias

- React (v19)
- Vite
- Tailwind CSS
- Context API
- Hooks (useState, useEffect, useMemo, useCallback)

## Estrutura principal

- `src/contexts/TodoContext.jsx` — Provider e hooks para manipular tarefas (add, toggle, remove).
- `src/hooks/useLocalStorage.js` — Hook customizado para persistência em `localStorage`.
- `src/hooks/useInput.js` — Hook customizado para controle de inputs.
- `src/components/*` — Componentes `TodoApp`, `TodoForm`, `TodoList`, `TodoItem`, `Filters`.

## Como rodar localmente

Instale dependências e rode em modo de desenvolvimento:

```bash
npm install
npm run dev
```

Observações:
- O projeto usa Tailwind CSS. Se a primeira execução não aplicar estilos, rode `npx tailwindcss -i ./src/index.css -o ./src/tailwind-output.css` ou apenas reinicie o servidor Vite após instalar dependências.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh