import { useState } from 'react'
import TodoForm from './Todoform'
import TodoList from './TodoList'
import './App.css'

function App() {
  // State utama disimpan di App (lifting state up)
  const [todos, setTodos] = useState([
    { id: 1, teks: 'Belajar komponen React', selesai: true },
    { id: 2, teks: 'Kerjakan tugas praktikum', selesai: false },
  ])
  const [filter, setFilter] = useState('semua')

  const tambahTodo = (teks) => {
    setTodos([...todos, { id: Date.now(), teks, selesai: false }])
  }

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, selesai: !todo.selesai } : todo
      )
    )
  }

  const hapusTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const totalSelesai = todos.filter((todo) => todo.selesai).length

  // Bonus: filter Semua / Aktif / Selesai
  const todosTampil = todos.filter((todo) => {
    if (filter === 'aktif') return !todo.selesai
    if (filter === 'selesai') return todo.selesai
    return true
  })

  return (
    <main className="app">
      <h1>To-Do List</h1>
      <p className="ringkasan">
        Total: {todos.length} tugas &middot; Selesai: {totalSelesai}
      </p>

      <TodoForm onTambah={tambahTodo} />

      <div className="filter">
        {['semua', 'aktif', 'selesai'].map((f) => (
          <button
            key={f}
            className={filter === f ? 'aktif' : ''}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <TodoList todos={todosTampil} onToggle={toggleTodo} onHapus={hapusTodo} />
    </main>
  )
}

export default App