import { createContext, useContext, useCallback } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const TodoContext = createContext(null)

export function TodoProvider({ children }) {
  const [todos, setTodos] = useLocalStorage('todos', [])

  const addTodo = useCallback((text) => {
    setTodos((prev) => [
      ...prev,
      { id: Date.now().toString(), text, completed: false },
    ])
  }, [setTodos])

  const toggleTodo = useCallback((id) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }, [setTodos])

  const removeTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }, [setTodos])

  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, removeTodo }}>
      {children}
    </TodoContext.Provider>
  )
}

export default TodoContext

export function useTodos() {
  return useContext(TodoContext)
}
