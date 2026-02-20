import React, { useState, useEffect, useCallback } from 'react'

const options = [
  { key: 'all', label: 'Todas' },
  { key: 'completed', label: 'Concluídas' },
  { key: 'pending', label: 'Pendentes' },
]

export default function Filters() {
  const [filter, setFilter] = useState(() => window.__TODO_FILTER__ || 'all')

  useEffect(() => {
    window.__TODO_FILTER__ = filter
  }, [filter])

  useEffect(() => {
    // notifica outros componentes sobre mudança de filtro
    const ev = new CustomEvent('todo-filter-changed', { detail: { filter } })
    window.dispatchEvent(ev)
  }, [filter])

  const onClick = useCallback((k) => setFilter(k), [])

  return (
    <div className="flex gap-2 mb-2">
      {options.map((o) => (
        <button
          key={o.key}
          onClick={() => onClick(o.key)}
          className={`text-sm px-3 py-1 rounded-full font-medium ${
            filter === o.key ? 'bg-indigo-500 text-white shadow-md' : 'bg-slate-700/30 text-slate-200'
          }`}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
