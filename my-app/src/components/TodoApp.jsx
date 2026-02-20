import React from 'react'
import { TodoProvider, useTodos } from '../contexts/TodoContext'
import TodoForm from './TodoForm'
import TodoList from './TodoList'
import Filters from './Filters'

function Header() {
  const { todos } = useTodos()
  const total = todos.length
  const done = todos.filter((t) => t.completed).length
  const remaining = total - done

  return (
    <header className=" justify-between mb-4">
      <div>
        <h1 className="text-3xl text-center font-extrabold text-white">Suas Tarefas</h1>
        <p className="text-sm text-slate-300">Você tem <span className="font-semibold text-white">{remaining}</span> tarefa(s) pendente(s)</p>
      </div>
      <div className="text-sm text-slate-300">{done} concluídas • {total} total</div>
    </header>
  )
}

export default function TodoApp() {
  return (
    <TodoProvider>
      <div className="min-h-screen flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-xl app-card backdrop-blur-md rounded-2xl shadow-2xl p-6">
          <Header />

          <main className="space-y-4">
            <TodoForm />
            <Filters />
            <div className="todo-list-scroll">
              <TodoList />
            </div>
          </main>

          <footer className="mt-4 text-center text-xs text-slate-300"> &copy;2026,Victor - Todos os direitos reservados.</footer>
        </div>
      </div>
    </TodoProvider>
  )
}
