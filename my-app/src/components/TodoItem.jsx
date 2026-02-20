import React, { useCallback } from 'react'
import { useTodos } from '../contexts/TodoContext'

export default function TodoItem({ todo }) {
  const { toggleTodo, removeTodo } = useTodos()

  const onToggle = useCallback(() => toggleTodo(todo.id), [toggleTodo, todo.id])
  const onRemove = useCallback(() => removeTodo(todo.id), [removeTodo, todo.id])

  return (
    <li className="flex items-center justify-between bg-gradient-to-r from-slate-800/30 to-slate-900/30 p-3 rounded-lg hover:shadow-lg transition-shadow duration-200">
      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
          className="h-5 w-5 text-indigo-500 bg-white rounded focus:ring-2 focus:ring-indigo-400"
        />
        <span className={`select-none ${todo.completed ? 'line-through text-slate-400' : 'text-white'}`}>{todo.text}</span>
      </label>

        <button
          onClick={onRemove}
          title="Remover" 
          className="">
        </button>
    </li>
  )
}
