import React, { useCallback } from 'react'
import useInput from '../hooks/useInput'
import { useTodos } from '../contexts/TodoContext'

export default function TodoForm() {
  const { addTodo } = useTodos()
  const { value, onChange, reset } = useInput('')

  const submit = useCallback(
    (e) => {
      e.preventDefault()
      const text = value.trim()
      if (!text) return
      addTodo(text)
      reset()
    },
    [value, addTodo, reset]
  )

  return (
    <form onSubmit={submit} className="flex gap-3 items-center">
      <input
        aria-label="Nova tarefa"
        className="flex-1 px-4 py-3 rounded-lg bg-slate-700/60 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
        placeholder="Adicione uma tarefa..."
        value={value}
        onChange={onChange}
      />

      <button
        type="submit"
        className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-lg transition-transform transform hover:-translate-y-0.5">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Adicionar
      </button>
    </form>
  )
}
