import React, { useMemo, useState, useEffect } from 'react'
import { useTodos } from '../contexts/TodoContext'
import TodoItem from './TodoItem'

function TodoListInner({ filter }) {
  const { todos } = useTodos()

  const filtered = useMemo(() => {
    if (filter === 'all') return todos
    if (filter === 'completed') return todos.filter((t) => t.completed)
    return todos.filter((t) => !t.completed)
  }, [todos, filter])

  if (filtered.length === 0)
    return <p className="text-sm text-slate-400">Nenhuma tarefa ainda — adicione uma acima.</p>

  return (
    <ul className="space-y-3">
      {filtered.map((t) => (
        <TodoItem key={t.id} todo={t} />
      ))}
    </ul>
  )
}

const MemoizedList = React.memo(TodoListInner)

export default function TodoList() {
  // Ler filtro inicial da janela (compatibilidade)
  const [filter, setFilter] = useState(() => window.__TODO_FILTER__ || 'all')

  useEffect(() => {
    const handler = (e) => setFilter(e?.detail?.filter || window.__TODO_FILTER__ || 'all')
    window.addEventListener('todo-filter-changed', handler)
    return () => window.removeEventListener('todo-filter-changed', handler)
  }, [])

  return <MemoizedList filter={filter} />
}
